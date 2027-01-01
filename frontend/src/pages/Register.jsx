import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";

export default function Register() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");

  if (user) return <Navigate to={user.role === "admin" ? "/admin" : "/home"} replace />;

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  function submit(e) {
    e.preventDefault();
    if (!form.name.trim()) return setError("Enter your name.");
    if (!form.email.includes("@")) return setError("Enter a valid email address.");
    if (form.password.length < 8) return setError("The password needs at least 8 characters.");
    if (form.password !== form.confirm) return setError("The two passwords do not match.");
    login({ role: "applicant", email: form.email.trim(), name: form.name.trim() });
    navigate("/home", { replace: true });
  }

  return (
    <div className="login-page">
      <aside className="login-brand">
        <p className="login-eyebrow">Eat bureaucracy for breakfast</p>
        <h1>Create your account</h1>
        <p>One account for your documents, your status and your appointment.</p>
      </aside>

      <main className="login-main">
        <form className="login-card" onSubmit={submit} noValidate>
          <h2>Create account</h2>

          <label htmlFor="reg-name">Full name</label>
          <input id="reg-name" type="text" value={form.name} onChange={set("name")} autoComplete="name" />

          <label htmlFor="reg-email">Email</label>
          <input id="reg-email" type="email" value={form.email} onChange={set("email")} autoComplete="email" />

          <label htmlFor="reg-password">Password (at least 8 characters)</label>
          <input id="reg-password" type="password" value={form.password} onChange={set("password")} autoComplete="new-password" />

          <label htmlFor="reg-confirm">Repeat password</label>
          <input id="reg-confirm" type="password" value={form.confirm} onChange={set("confirm")} autoComplete="new-password" />

          {error && <p className="login-error" role="alert">{error}</p>}

          <button type="submit" className="login-submit">Create account</button>
          <p className="login-note">Demo only: no account is really created and nothing is saved.</p>
          <p className="login-note">Already have an account? <Link to="/login">Sign in</Link></p>
        </form>
      </main>
    </div>
  );
}