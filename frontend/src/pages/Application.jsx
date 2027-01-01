import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAppState } from "../AppState";
import { useAuth } from "../AuthContext";
import { ANSWER_KEYS, FUNDING_OPTIONS, INSURANCE_OPTIONS, deriveApplication, visibleFields } from "../flow";

const sourceTag = {
  passport: ["From your passport", "tag-doc"],
  answer: ["From your answer", "tag-answer"],
  account: ["From your account", "tag-answer"],
};

function tagFor(def, value, baseValue) {
  if (!value) return ["Please fill in", "tag-confirm"];
  if (def.source === "user") return ["Entered by you", "tag-inferred"];
  const fromAnswers = ANSWER_KEYS.includes(def.key);
  if (!fromAnswers && value !== baseValue) return ["Edited by you", "tag-inferred"];
  return sourceTag[def.source];
}

export default function Application() {
  const { state, update } = useAppState();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const base = deriveApplication(state, user);
  const app = state.application ?? base;
  const fields = visibleFields(app);

  function setField(key, value) {
    const changes = { application: { ...app, [key]: value } };
    if (ANSWER_KEYS.includes(key)) {
      changes.answers = { ...(state.answers || {}), [key]: value };
    }
    update(changes);
  }

  function next(e) {
    e.preventDefault();
    const missing = fields.filter((d) => !(app[d.key] || "").toString().trim());
    if (missing.length) {
      setError(`Please fill in: ${missing.map((d) => d.label).join(", ")}.`);
      return;
    }
    setError("");
    update({ application: app });
    navigate("/documents");
  }

  return (
    <>
      <h1>Your application</h1>
      <p className="lead">We filled in what we could. Check every field and change anything that is wrong.</p>

      {!state.passport && (
        <div className="card">
          <strong>No passport scanned yet.</strong>{" "}
          <Link to="/passport">Upload your passport</Link> to fill in the first fields automatically.
        </div>
      )}

      <form className="card app-form" onSubmit={next} noValidate>
        <div className="form-grid">
          {fields.map((def) => {
            const value = app[def.key] ?? "";
            const [tagLabel, tagClass] = tagFor(def, value, base[def.key]);
            const options = def.type === "funding" ? FUNDING_OPTIONS : INSURANCE_OPTIONS;
            return (
              <div className="app-field" key={def.key}>
                <div className="app-field-top">
                  <label htmlFor={def.key}>{def.label}</label>
                  <span className={`tag ${tagClass}`}>{tagLabel}</span>
                </div>
                {def.type === "funding" || def.type === "insurance" ? (
                  <select id={def.key} value={value} onChange={(e) => setField(def.key, e.target.value)}>
                    <option value="" disabled>Select</option>
                    {options.map((o) => <option key={o.value}>{o.value}</option>)}
                  </select>
                ) : (
                  <input id={def.key} type={def.type} value={value} onChange={(e) => setField(def.key, e.target.value)} />
                )}
              </div>
            );
          })}
        </div>

        {error && <p className="form-error" role="alert">{error}</p>}

        <div className="row">
          <button type="button" onClick={() => navigate("/passport")}>Back</button>
          <button type="submit" className="primary">Continue</button>
        </div>
      </form>
    </>
  );
}