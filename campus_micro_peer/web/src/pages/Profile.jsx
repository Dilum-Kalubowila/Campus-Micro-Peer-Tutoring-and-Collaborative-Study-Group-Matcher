
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { api } from "../services/api";

export default function Profile() {
  const { user, token, setUser, clearAuth } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] =
    useState(user.fullName);

  const [currentSemester, setCurrentSemester] =
    useState(user.currentSemester);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let active = true;

    api("/users/me", "GET", undefined, token)
      .then(result => {
        if (!active) return;

        setUser(result.data);
        setFullName(result.data.fullName);
        setCurrentSemester(result.data.currentSemester);
      })
      .catch(error => {
        if (!active) return;

        if (error.status === 401) {
          clearAuth();
          navigate("/login", { replace: true });
        } else {
          setError(error.message);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [token, setUser, navigate]);

  async function handleSubmit(e) {
    e.preventDefault();

    setError("");
    setMessage("");
    setBusy(true);

    try {
      const result = await api(
        "/users/me",
        "PATCH",
        {
          fullName: fullName.trim(),
          currentSemester: Number(currentSemester)
        },
        token
      );

      setUser(result.data);
      setMessage("Profile updated successfully");

    } catch (error) {
      if (error.status === 401) {
        clearAuth();
        navigate("/login", { replace: true });
      } else {
        setError(error.message);
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-card">
      <h1>My Profile</h1>

      {loading && <p>Loading profile...</p>}

      <form onSubmit={handleSubmit}>

        <label htmlFor="name">Full name</label>

        <input
          id="name"
          value={fullName}
          onChange={e => setFullName(e.target.value)}
          minLength={2}
          maxLength={100}
          required
        />

        <label htmlFor="email">Email address</label>

        <input
          id="email"
          value={user.email}
          readOnly
        />

        <label htmlFor="semester">
          Current semester
        </label>

        <select
          id="semester"
          value={currentSemester}
          onChange={e => setCurrentSemester(e.target.value)}
          required
        >
          {Array.from({ length: 8 }, (_, i) => (
            <option key={i + 1} value={i + 1}>
              Semester {i + 1}
            </option>
          ))}
        </select>

        <label>Account role</label>
        <input value={user.role} readOnly />

        {message && (
          <p className="success" role="status">{message}</p>
        )}

        {error && (
          <p className="error" role="alert">{error}</p>
        )}

        <button
          type="submit"
          disabled={loading || busy}
        >
          {busy ? "Saving..." : "Save Changes"}
        </button>

      </form>

      <p className="auth-footer">
        <Link to="/dashboard">Back to Dashboard</Link>
      </p>
    </main>
  );
}
