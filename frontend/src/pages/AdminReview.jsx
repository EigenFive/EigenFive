
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useAdminState } from "../AdminState";
import LogoutButton from "../components/LogoutButton";

const tagInfo = {
  doc: ["From document", "tag-doc"],
  answer: ["From answer", "tag-answer"],
  inferred: ["Inferred", "tag-inferred"],
  confirm: ["Please confirm", "tag-confirm"],
};
const authorLabel = { authority: "Ausländerbehörde", student: "Student", ai_agent: "AI check" };

export default function AdminReview() {
  const { id } = useParams();
  const { applications, addComment, setAppointment } = useAdminState();
  const app = applications.find((a) => a.id === id);

  const [comment, setComment] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [place, setPlace] = useState(app ? `${app.city} foreigners’ office` : "");
  const [error, setError] = useState("");
  const [saved, setSaved] = useState("");

  if (!app) {
    return (
      <div className="admin-page">
        <Link to="/admin" className="back-link">← Back to list</Link>
        <h1>Application not found</h1>
      </div>
    );
  }

  const today = new Date().toISOString().slice(0, 10);

  function sendComment() {
    if (!comment.trim()) {
      setError("Write a comment first.");
      return;
    }
    addComment(app.id, comment.trim());
    setComment("");
    setError("");
    setSaved("Comment saved. Status changed to Waiting for student.");
  }

  function saveAppointment() {
    if (!date || !time || !place.trim()) {
      setError("Choose a date, a time and a place for the appointment.");
      return;
    }
    setAppointment(app.id, { date, time, place: place.trim() });
    setError("");
    setSaved("Appointment saved. Status changed to Appointment set.");
  }

  return (
    <div className="admin-page">
      <header className="admin-top">
        <div>
          <Link to="/admin" className="back-link">← Back to list</Link>
          <h1>{app.name}</h1>
          <p className="login-note">{app.id} · {app.type} · {app.city} · Status: {app.status}</p>
        </div>
        <LogoutButton />
      </header>

      <section className="admin-section">
        <h2>Uploaded documents</h2>
        <div className="doc-grid">
          {app.documents.map((d) => (
            <div className="doc-card" key={d.id}>
              <strong>{d.type}</strong>
              <span className="login-note">{d.fileName}</span>
              <ul>
                {d.checks.map(([label, ok]) => (
                  <li key={label}>{ok ? "Passed" : "Please check"}: {label}</li>
                ))}
              </ul>
              <button type="button" className="row-btn" disabled>Open file</button>
            </div>
          ))}
        </div>
        <p className="login-note">File preview comes once the upload endpoint exists.</p>
      </section>

      <section className="admin-section">
        <h2>Data from the applicant</h2>
        <div className="detail-fields">
          {app.fields.map((f) => (
            <div className="detail-field" key={f.label}>
              <small>{f.label}</small>
              <strong>{f.value}</strong>
              <span className={`tag ${tagInfo[f.tag][1]}`}>{tagInfo[f.tag][0]}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="admin-section">
        <h2>Comments</h2>
        {app.comments.length === 0 && <p className="login-note">No comments yet.</p>}
        {app.comments.map((c) => (
          <div className="comment" key={c.id}>
            <small>{authorLabel[c.author]} · {new Date(c.createdAt).toLocaleString("de-DE")}</small>
            <p>{c.text}</p>
          </div>
        ))}
        <label htmlFor="comment">New comment for the student</label>
        <textarea id="comment" rows="4" value={comment} onChange={(e) => setComment(e.target.value)} placeholder="For example: Please upload a clearer copy of your passport photo page." />
        <button type="button" className="primary" onClick={sendComment}>Send comment</button>
      </section>

      <section className="admin-section">
        <h2>Biometric appointment</h2>
        {app.appointment && (
          <p className="comment">
            Set for {app.appointment.date} at {app.appointment.time}, {app.appointment.place}
          </p>
        )}
        <div className="appt-row">
          <div><label htmlFor="date">Date</label><input id="date" type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} /></div>
          <div><label htmlFor="time">Time</label><input id="time" type="time" value={time} onChange={(e) => setTime(e.target.value)} /></div>
          <div className="grow"><label htmlFor="place">Place</label><input id="place" type="text" value={place} onChange={(e) => setPlace(e.target.value)} /></div>
        </div>
        <button type="button" className="primary" onClick={saveAppointment}>Save appointment</button>
      </section>

      {error && <p className="login-error" role="alert">{error}</p>}
      {saved && <p className="saved-note" role="status">{saved}</p>}

      <Link to="/admin" className="back-link">← Back to list</Link>
    </div>
  );
}