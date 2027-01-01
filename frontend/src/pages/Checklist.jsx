import { useNavigate } from "react-router-dom";
import { useAppState } from "../AppState";
import { checklistFor } from "../flow";

export default function Checklist() {
  const { state, update } = useAppState();
  const navigate = useNavigate();
  const items = checklistFor(state);
  const checked = state.checked || {};
  const toggle = (id) => update({ checked: { ...checked, [id]: !checked[id] } });

  return (
    <>
      <h1>Your checklist</h1>
      <p className="lead">
        Based on your answers for {state.city || "your city"}. Tick what you already have. You upload the files in the next steps.
      </p>
      <div className="card">
        {items.map((item) => (
          <label className="check" key={item.id}>
            <input type="checkbox" checked={!!checked[item.id]} onChange={() => toggle(item.id)} />
            <span>
              {item.label}<br />
              <small className="note">{item.why}</small>
            </span>
          </label>
        ))}
        <div className="row">
          <button type="button" onClick={() => navigate("/interview")}>Back</button>
          <button type="button" className="primary" onClick={() => navigate("/passport")}>Continue</button>
        </div>
      </div>
    </>
  );
}