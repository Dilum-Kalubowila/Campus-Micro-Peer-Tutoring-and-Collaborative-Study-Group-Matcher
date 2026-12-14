
import { useState } from "react";
import {
  Link,
  useNavigate,
  useLocation
} from "react-router-dom";

import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);

    try {
      await login(email.trim(), password);

      navigate("/dashboard", {
        replace: true
      });

    } catch (error) {
      setError(error.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-card">
      <h1>Student Login</h1>

      <p className="subtitle">
        Campus Micro Peer Learning Platform
      </p>

      {location.state?.message && (
        <p className="success">
          {location.state.message}
        </p>
      )}

      <form onSubmit={handleSubmit}>

        <label htmlFor="email">Email address</label>

        <input
          id="email"
          type="email"
          placeholder="Enter your email"
          autoComplete="username"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />

        <label htmlFor="password">Password</label>

        <input
          id="password"
          type="password"
          placeholder="Enter your password"
          autoComplete="current-password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />

        {error && (
          <p className="error" role="alert">{error}</p>
        )}

        <button disabled={busy} type="submit">
          {busy ? "Logging in..." : "Login"}
        </button>

      </form>

      <p className="auth-footer">
        New student?
        {" "}
        <Link to="/register">Create an account</Link>
      </p>
    </main>
  );
}
