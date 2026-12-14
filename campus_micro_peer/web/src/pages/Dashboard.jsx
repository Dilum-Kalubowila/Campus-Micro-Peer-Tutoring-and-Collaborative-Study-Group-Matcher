
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [semester, setSemester] =
    useState(user.currentSemester);

  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleLogout() {
    setError("");
    setBusy(true);

    try {
      await logout();

      navigate("/login", {
        replace: true
      });

    } catch (error) {
      setError(error.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="dashboard-page">

      <header className="dashboard-header">
        <strong>Campus Peer Learning</strong>

        <div className="header-actions">
          <Link to="/profile">My Profile</Link>

          <button
            onClick={handleLogout}
            disabled={busy}
          >
            {busy ? "Logging out..." : "Logout"}
          </button>
        </div>
      </header>

      {error && (
        <p className="error" role="alert">{error}</p>
      )}

      <section className="welcome-section">
        <h1>Welcome, {user.fullName}!</h1>

        <p>
          Current semester: Semester {user.currentSemester}
        </p>
      </section>

      <section className="semester-section">
        <h2>Browse semesters</h2>

        <div className="semester-grid">
          {Array.from({ length: 8 }, (_, i) => i + 1)
            .map(n => (
              <button
                key={n}
                className={
                  semester === n
                    ? "semester-button active-semester"
                    : "semester-button"
                }
                onClick={() => setSemester(n)}
              >
                Semester {n}

                {user.currentSemester === n && (
                  <small>Current semester</small>
                )}
              </button>
            ))}
        </div>

        <p>Browsing Semester {semester}</p>
      </section>

      <section className="feature-grid">

        <article className="feature-card">
          <h3>Learning Materials</h3>
          <p>Coming in a later sprint.</p>
        </article>

        <article className="feature-card">
          <h3>Peer Tutoring</h3>
          <p>Coming in a later sprint.</p>
        </article>

        <article className="feature-card">
          <h3>Study Groups</h3>
          <p>Coming in a later sprint.</p>
        </article>

      </section>

    </main>
  );
}
