import { useNavigate } from "react-router-dom";
import { useAppState } from "../AppState";
import { FUNDING_OPTIONS, INSURANCE_OPTIONS } from "../flow";

export default function Interview() {
  const { state, update } = useAppState();
  const navigate = useNavigate();
  const answers = state.answers || {};

  function setAnswer(key, value) {
    const changes = { answers: { ...answers, [key]: value } };
    // keep an already opened application form in step with the answers
    if (state.application) changes.application = { ...state.application, [key]: value };
    update(changes);
  }

  const ready =
    answers.funding &&
    (answers.funding !== "Other" || (answers.fundingOther || "").trim()) &&
    answers.insurance &&
    (answers.insuranceName || "").trim();

  return (
    <>
      <h1>Two quick questions</h1>
      <p className="lead">Your answers decide which documents you need to bring.</p>

      <div className="card">
        <fieldset className="question">
          <legend>How will you pay for your stay?</legend>
          <p className="note">This is your proof of financial means.</p>
          {FUNDING_OPTIONS.map((o) => (
            <label className="option" key={o.value}>
              <input
                type="radio"
                name="funding"
                value={o.value}
                checked={answers.funding === o.value}
                onChange={() => setAnswer("funding", o.value)}
              />
              <strong>{o.value}</strong><br />
              <span className="note">{o.hint}</span>
            </label>
          ))}

          {answers.funding === "Other" && (
            <div className="text-field">
              <label htmlFor="funding-other">Describe your means of financial proof</label>
              <input
                id="funding-other"
                type="text"
                value={answers.fundingOther || ""}
                onChange={(e) => setAnswer("fundingOther", e.target.value)}
                placeholder="For example: savings from a part-time job plus a parent’s bank guarantee"
              />
            </div>
          )}
        </fieldset>

        <fieldset className="question">
          <legend>Which health insurance do you have?</legend>
          {INSURANCE_OPTIONS.map((o) => (
            <label className="option" key={o.value}>
              <input
                type="radio"
                name="insurance"
                value={o.value}
                checked={answers.insurance === o.value}
                onChange={() => setAnswer("insurance", o.value)}
              />
              <strong>{o.value}</strong><br />
              <span className="note">{o.hint}</span>
            </label>
          ))}

          <div className="text-field">
            <label htmlFor="insurance-name">Name of your insurance</label>
            <input
              id="insurance-name"
              type="text"
              value={answers.insuranceName || ""}
              onChange={(e) => setAnswer("insuranceName", e.target.value)}
              placeholder="For example: TK, AOK, Barmer, Allianz"
            />
          </div>
        </fieldset>

        <div className="row">
          <button type="button" onClick={() => navigate("/")}>Back</button>
          <button type="button" className="primary" disabled={!ready} onClick={() => navigate("/checklist")}>
            Continue
          </button>
        </div>
      </div>
    </>
  );
}