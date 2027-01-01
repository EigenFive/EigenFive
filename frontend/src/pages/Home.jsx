import { useNavigate } from "react-router-dom";
import { useAppState } from "../AppState";
import { checklistFor } from "../flow";

export default function Home() {
  const { state, update } = useAppState();
  const navigate = useNavigate();

  const docs = state.documents || {};
  const items = checklistFor(state);
  const isDone = (id) => (id === "passport" ? !!state.passport : !!docs[id]);
  const collected = items.filter((i) => isDone(i.id)).length;
  const total = items.length;

  const status = [
    [
      "Draft prepared",
      !!state.application,
      state.application ? "Ready to download" : "Fill in your application first",
    ],
    ["Documents ready", total > 0 && collected === total, `${collected} of ${total} uploaded`],
    ["Sent to the office", !!state.sent, state.sent ? "You submitted your application" : "Not sent yet"],
    ["Appointment confirmed", false, "Waiting for the office"],
    ["Decision", false, "Made by the office"],
  ];

  return (
    <>
      <h1>Welcome back</h1>
      <p className="lead">{state.process} in {state.city}.</p>

      <div className="row">
        <button type="button" className="primary" onClick={() => navigate("/")}>
          Start application
        </button>
      </div>

      <div className="card">
        <strong>Current status</strong>
        {status.map(([name, done, note]) => (
          <div className="field" key={name}>
            <div>
              <strong>{name}</strong>
              <small>{note}</small>
            </div>
            <span className={`tag ${done ? "tag-answer" : "tag-inferred"}`}>
              {done ? "Done" : "Open"}
            </span>
          </div>
        ))}
      </div>

      <div className="card">
        <strong>Your details</strong>
        <p className="note">Name, documents, funding, insurance, and dates.</p>
        <div className="row">
          <button type="button" className="primary" onClick={() => navigate("/application")}>
            Edit your details
          </button>
          <button type="button" onClick={() => navigate("/checklist")}>View checklist</button>
          <button type="button" onClick={() => navigate("/result")}>View status</button>
        </div>
      </div>

      <div className="row">
        <button type="button" onClick={() => update({ sent: !state.sent })}>
          {state.sent ? "Mark as not sent" : "Mark as sent"}
        </button>
      </div>
    </>
  );
}