import { useNavigate } from "react-router-dom";
import { useAppState } from "../AppState";
import AuthorityComments from "../components/AuthorityComments";

export default function Result() {
  const { state, update } = useAppState();
  const navigate = useNavigate();
  const isExtension = state.process.includes("extension");

  const date = new Date(state.expiry);
  if (isExtension) date.setMonth(date.getMonth() - 3);
  const deadline = date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

  const funding = `Proof of funding: ${state.answers.funding || "Blocked account"}`;
  const items = isExtension
    ? ["Passport and a copy", "Enrollment certificate (current semester)", funding, "Health insurance confirmation", "Passport photo", "Confirmation of your registered address"]
    : ["Passport and a copy", "Entry visa or proof of legal entry", "Admission or enrollment certificate", funding, "Health insurance confirmation", "Passport photo", "Confirmation of your registered address"];

  const toggle = (i) =>
    update({ checked: { ...state.checked, [i]: !state.checked[i] } });

  return (
    <>
      <h1>Your draft is ready</h1>
      <p className="lead">
        Review the draft, bring the documents below, and send your application yourself.
      </p>
      <div className="card">
        <strong>{isExtension ? `Send your application by ${deadline}` : `Apply before ${deadline}`}</strong>
        <p className="note" style={{ margin: "6px 0 0" }}>
          Check your city’s own page for the current rule. This date is an example.
        </p>
      </div>
      <div className="card">
        <strong>Checklist for {state.city}</strong>
        {items.map((item, i) => (
          <label className="check" key={item}>
            <input type="checkbox" checked={!!state.checked[i]} onChange={() => toggle(i)} />
            {item}
          </label>
        ))}
      </div>

      <AuthorityComments />

      <div className="row">
        <button onClick={() => navigate("/review")}>Back to review</button>
        <button onClick={() => alert("Demo: PDF download comes with the backend")}>Download draft form</button>
        <button className="primary" onClick={() => navigate("/home")}>Go to home</button>
      </div>
      <p className="note">Draft only, not legal advice. The foreigners’ office makes the decision.</p>
    </>
  );
}