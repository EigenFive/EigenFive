import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState("applicant");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

if (user) return <Navigate to={user.role === "admin" ? "/admin" : "/home"} replace />;

  function submit(e) {
    e.preventDefault();
    if (!email.includes("@") || !password) {
      setError("Enter your email and password.");
      return;
    }
    const u = login({ role, email });
    navigate(u.role === "admin" ? "/admin" : "/home", { replace: true });
  }

  return (
    <div className="login-page">
      <aside className="login-brand">
        <p className="login-eyebrow">Eat bureaucracy for breakfast</p>
        <h1>Your residence permit, in one place.</h1>
        <p>Submit documents, follow your status and get your biometric appointment without waiting for letters.</p>
      </aside>

      <main className="login-main">
        <form className="login-card" onSubmit={submit}>
          <h2>Sign in</h2>

          <div className="role-toggle" role="group" aria-label="Sign in as">
            <button type="button" aria-pressed={role === "applicant"} className={role === "applicant" ? "on" : ""} onClick={() => setRole("applicant")}>
              Applicant
            </button>
            <button type="button" aria-pressed={role === "admin"} className={role === "admin" ? "on" : ""} onClick={() => setRole("admin")}>
              Administrator
            </button>
          </div>

          <label htmlFor="email">Email</label>
          <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={role === "admin" ? "name@auslaenderbehoerde.example" : "you@example.com"} autoComplete="username" />

          <label htmlFor="password">Password</label>
          <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />

          {error && <p className="login-error" role="alert">{error}</p>}

          <button type="submit" className="login-submit">
            Sign in as {role === "admin" ? "administrator" : "applicant"}
          </button>
          {role === "applicant" && (<p className="login-note">New here? <Link to="/register">Create an account</Link></p>)}

          <p className="login-note">Demo only: any email and password work. Real sign-in comes with the backend.</p>
        </form>
      </main>
    </div>
  );
}