import { useNavigate } from "react-router-dom";
import { useAppState } from "../AppState";
import { checklistFor } from "../flow";
import AuthorityComments from "../components/AuthorityComments";

export default function Result() {
  const { state } = useAppState();
  const navigate = useNavigate();
  const docs = state.documents || {};
  const items = checklistFor(state);
  const isDone = (id) => (id === "passport" ? !!state.passport : !!docs[id]);
  const doneCount = items.filter((i) => isDone(i.id)).length;

  return (
    <>
      <h1>Your application status</h1>
      <p className="lead">
        {state.sent
          ? "Your application was submitted. The foreigners’ office will review it."
          : "You have not submitted your application yet."}
      </p>

      <div className="card">
        <h2 className="card-title">Your documents ({doneCount} of {items.length})</h2>
        {items.map((item) => (
          <div className="review-row" key={item.id}>
            <small>{item.label}</small>
            {isDone(item.id) ? <span className="ok">Uploaded</span> : <span className="missing">Missing</span>}
          </div>
        ))}
      </div>

      <AuthorityComments />

      <div className="row">
        <button type="button" onClick={() => navigate("/payment")}>Back to payment</button>
        <button
          type="button"
          onClick={() => alert("Demo: the real version downloads your filled-in draft form as a PDF.")}
        >
          Download draft form
        </button>
        <button type="button" className="primary" onClick={() => navigate("/home")}>Go to home</button>
      </div>

      <p className="note">Draft only, not legal advice. The foreigners’ office makes the decision.</p>
    </>
  );
}