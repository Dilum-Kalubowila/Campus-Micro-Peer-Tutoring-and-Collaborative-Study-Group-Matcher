
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../services/api";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    currentSemester: ""
  });

  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (form.fullName.trim().length < 2) {
      setError("Please enter a valid full name");
      return;
    }

    if (form.password.length < 8) {
      setError("Password must have at least 8 characters");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setBusy(true);

    try {
      await api("/auth/register", "POST", {
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        password: form.password,
        currentSemester: Number(form.currentSemester)
      });

      navigate("/login", {
        state: {
          message: "Registration successful. Please log in."
        }
      });

    } catch (error) {
      setError(error.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-card">
      <h1>Create Student Account</h1>

      <p className="subtitle">
        Campus Micro Peer Learning Platform
      </p>

      <form onSubmit={handleSubmit}>

        <label htmlFor="fullName">Full name</label>
        <input
          id="fullName"
          name="fullName"
          placeholder="Enter your full name"
          value={form.fullName}
          onChange={handleChange}
          required
        />

        <label htmlFor="email">Email address</label>
        <input
          id="email"
          type="email"
          name="email"
          placeholder="Enter your email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          name="password"
          placeholder="Minimum 8 characters"
          minLength={8}
          autoComplete="new-password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <label htmlFor="confirmPassword">
          Confirm password
        </label>

        <input
          id="confirmPassword"
          type="password"
          name="confirmPassword"
          placeholder="Re-enter your password"
          autoComplete="new-password"
          value={form.confirmPassword}
          onChange={handleChange}
          required
        />

        <label htmlFor="semester">
          Current semester
        </label>

        <select
          id="semester"
          name="currentSemester"
          value={form.currentSemester}
          onChange={handleChange}
          required
        >
          <option value="">Select semester</option>

          {Array.from({ length: 8 }, (_, i) => (
            <option key={i + 1} value={i + 1}>
              Semester {i + 1}
            </option>
          ))}
        </select>

        {error && (
          <p className="error" role="alert">{error}</p>
        )}

        <button disabled={busy} type="submit">
          {busy ? "Registering..." : "Register"}
        </button>

      </form>

      <p className="auth-footer">
        Already have an account?
        {" "}
        <Link to="/login">Login</Link>
      </p>
    </main>
  );
}
