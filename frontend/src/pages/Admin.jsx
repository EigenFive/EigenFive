import { useState } from "react";
import { Link } from "react-router-dom";
import { useAdminState } from "../AdminState";
import LogoutButton from "../components/LogoutButton";

const aiLabel = { green: "Looks complete", yellow: "Please check", red: "Issue found" };
const statuses = ["Ready for review", "Needs a second look", "Appointment to set", "Waiting for student", "Appointment set"];

export default function Admin() {
  const { applications } = useAdminState();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [ai, setAi] = useState("all");

  const count = (s) => applications.filter((a) => a.status === s).length;

  const q = query.trim().toLowerCase();
  const shown = applications.filter(
    (a) =>
      (status === "all" || a.status === status) &&
      (ai === "all" || a.ai === ai) &&
      [a.id, a.name, a.type, a.city, a.status].join(" ").toLowerCase().includes(q)
  );
  const filtering = query !== "" || status !== "all" || ai !== "all";

  function clearAll() {
    setQuery("");
    setStatus("all");
    setAi("all");
  }

  return (
    <div className="admin-page">
      <header className="admin-top">
        <div>
          <p className="login-eyebrow">Ausländerbehörde</p>
          <h1>Applications to review</h1>
        </div>
        <LogoutButton />
      </header>

      <section className="admin-cards">
        {statuses.map((s) => (
          <div className="admin-card" key={s}><strong>{count(s)}</strong><span>{s}</span></div>
        ))}
      </section>

      <div className="search-row" role="search">
        <label htmlFor="search" className="sr-only">Search applications</label>
        <input
          id="search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search name, ID, city..."
        />

        <label htmlFor="status-filter" className="sr-only">Filter by status</label>
        <select id="status-filter" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="all">All statuses</option>
          {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>

        <label htmlFor="ai-filter" className="sr-only">Filter by AI check</label>
        <select id="ai-filter" value={ai} onChange={(e) => setAi(e.target.value)}>
          <option value="all">All AI checks</option>
          <option value="green">Green</option>
          <option value="yellow">Yellow</option>
          <option value="red">Red</option>
        </select>

        <button type="button" className="row-btn" onClick={clearAll} disabled={!filtering}>Clear</button>
        <span className="login-note">{shown.length} of {applications.length} shown</span>
      </div>

      <table className="admin-table">
        <thead>
          <tr><th>ID</th><th>Applicant</th><th>Type</th><th>City</th><th>AI check</th><th>Status</th><th></th></tr>
        </thead>
        <tbody>
          {shown.map((a) => (
            <tr key={a.id}>
              <td>{a.id}</td>
              <td>{a.name}</td>
              <td>{a.type}</td>
              <td>{a.city}</td>
              <td><span className={`lane ${a.ai}`}>{aiLabel[a.ai]}</span></td>
              <td>{a.status}</td>
              <td><Link to={`/admin/applications/${a.id}`} className="row-btn">Review</Link></td>
            </tr>
          ))}
          {shown.length === 0 && (
            <tr><td colSpan="7">No applications match your search or filters.</td></tr>
          )}
        </tbody>
      </table>
      <p className="login-note">Sample data. Changes reset when you reload the page.</p>
    </div>
  );
}