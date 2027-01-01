import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAppState } from "../AppState";
import { useAuth } from "../AuthContext";
import { checklistFor, deriveApplication, fmtDate, visibleFields } from "../flow";

export default function Review() {
  const { state, update } = useAppState();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [confirmed, setConfirmed] = useState(false);

  const app = state.application ?? deriveApplication(state, user);
  const docs = state.documents || {};
  const items = checklistFor(state).filter((i) => i.id !== "passport");
  const missing = items.filter((i) => !docs[i.id]);
  const canSubmit = confirmed && !!state.passport && missing.length === 0;

  function submit() {
    update({ sent: true });
    navigate("/payment");
  }

  return (
    <>
      <h1>Review and submit</h1>
      <p className="lead">Check everything once more. You can go back to change anything.</p>

      <div className="card">
        <h2 className="card-title">Passport</h2>
        {state.passport ? (
          <div className="file-row">
            <div className="file-meta">{state.passport.file.name}</div>
            <a className="btn-link" href={state.passport.file.url} target="_blank" rel="noreferrer">View</a>
          </div>
        ) : (
          <p className="missing">Missing. <Link to="/passport">Upload your passport</Link></p>
        )}
      </div>

      <div className="card">
        <h2 className="card-title">Your application</h2>
        {visibleFields(app).map((d) => (
          <div className="review-row" key={d.key}>
            <small>{d.label}</small>
            <strong>{d.type === "date" ? fmtDate(app[d.key]) : app[d.key] || "Missing"}</strong>
          </div>
        ))}
        <div className="row"><Link className="btn-link" to="/application">Edit</Link></div>
      </div>

      <div className="card">
        <h2 className="card-title">Documents</h2>
        {items.map((item) => {
          const d = docs[item.id];
          return (
            <div className="review-row" key={item.id}>
              <small>{item.label}</small>
              {d ? (
                <a href={d.url} target="_blank" rel="noreferrer">{d.name}</a>
              ) : (
                <span className="missing">Missing</span>
              )}
            </div>
          );
        })}
        {missing.length > 0 && <div className="row"><Link className="btn-link" to="/documents">Upload missing documents</Link></div>}
      </div>

      <div className="card">
        <label className="check">
          <input type="checkbox" checked={confirmed} onChange={(e) => setConfirmed(e.target.checked)} />
          I confirm that the information and documents are correct.
        </label>
        {!canSubmit && (
          <p className="note">
            {!state.passport ? "Upload your passport first. " : ""}
            {missing.length > 0 ? `${missing.length} document(s) still missing. ` : ""}
            {!confirmed ? "Tick the confirmation to submit." : ""}
          </p>
        )}
        <div className="row">
          <button type="button" onClick={() => navigate("/documents")}>Back</button>
          <button type="button" className="primary" disabled={!canSubmit} onClick={submit}>Submit application</button>
        </div>
      </div>
    </>
  );
}