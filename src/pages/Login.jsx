import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await login(form.username, form.password);
      navigate("/landing");
    } catch {
      setError("Wrong username or password.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="auth-layout">
      <aside className="auth-hero">
        <div className="brand-mark">EN</div>
        <p className="eyebrow">e-farm nexus</p>
        <p>
          Track field activity, protect records, and stay connected to your
          agricultural workflow from one secure workspace.
        </p>
        <div className="field-rows" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </aside>

      <div className="auth-panel">
        <p className="eyebrow">welcome back</p>
        <h2>Sign in to E-Farm</h2>
        <p className="auth-copy">
          Access your dashboard, farm records, and protected tools.
        </p>

        <form onSubmit={handleSubmit}>
          <label>
            Username
            <input
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              autoComplete="username"
              placeholder="farmer_001"
              required
            />
          </label>
          <label>
            Password
            <span className="password-field">
              <input
                type={showPassword ? "text" : "password"}
                value={form.password}
                onChange={(e) =>
                  setForm({ ...form, password: e.target.value })
                }
                autoComplete="current-password"
                placeholder="Enter your password"
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword((visible) => !visible)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </span>
          </label>
          {error && <p className="error">{error}</p>}
          <button type="submit" disabled={busy}>
            {busy ? "Signing in..." : "Sign in"}
          </button>
        </form>
        <p className="switch">
          New to E-Farm? <Link to="/register">Create an account</Link>
        </p>
      </div>
    </section>
  );
}
