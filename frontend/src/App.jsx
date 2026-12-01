import React from "react";
import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export default function App() {
  const [dbVersion, setDbVersion] = useState("Checking...");
  const [message, setMessage] = useState("Hello from React -> Flask -> Postgres");
  const [checks, setChecks] = useState([]);
  const [error, setError] = useState("");

  async function loadData() {
    try {
      setError("");
      const [healthRes, checksRes] = await Promise.all([
        fetch(`${API_URL}/api/health`),
        fetch(`${API_URL}/api/checks`),
      ]);
      if (!healthRes.ok || !checksRes.ok) {
        throw new Error(`HTTP ${healthRes.status} / ${checksRes.status}`);
      }
      const healthData = await healthRes.json();
      const checksData = await checksRes.json();
      setDbVersion(healthData.postgres_version);
      setChecks(checksData);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!message.trim()) return;

    try {
      setError("");
      const res = await fetch(`${API_URL}/api/checks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });
      if (!res.ok) {
        throw new Error(`POST failed with HTTP ${res.status}`);
      }
      setMessage("");
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  return (
    <main style={{ maxWidth: 640, margin: "2rem auto", fontFamily: "sans-serif" }}>
      <h1>Frontend → Backend → PostgreSQL Test</h1>
      <p><strong>Database:</strong> {dbVersion}</p>
      {error && <p style={{ color: "crimson" }}><strong>Error:</strong> {error}</p>}

      <form onSubmit={handleSubmit} style={{ display: "flex", gap: "0.5rem", marginBottom: "1.5rem" }}>
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Enter a test note..."
          style={{ flex: 1, padding: "0.5rem" }}
        />
        <button type="submit" style={{ padding: "0.5rem 1rem" }}>Save to DB</button>
      </form>

      <h2>Saved Rows in PostgreSQL</h2>
      <ul>
        {checks.map((item) => (
          <li key={item.id}>
            #{item.id}: {item.message} <small>({item.created_at})</small>
          </li>
        ))}
      </ul>
    </main>
  );
}