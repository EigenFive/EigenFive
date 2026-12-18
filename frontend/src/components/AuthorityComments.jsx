import { useAdminState } from "../AdminState";

// Demo: the signed-in applicant is Meera Rao, application A-1001.
const MY_APPLICATION_ID = "A-1001";
const authorLabel = { authority: "Ausländerbehörde", ai_agent: "AI check", student: "You" };

export default function AuthorityComments() {
  const { applications } = useAdminState();
  const app = applications.find((a) => a.id === MY_APPLICATION_ID);
  if (!app) return null;

  return (
    <div className="card">
      <h2 className="card-title">Comments from the Ausländerbehörde</h2>
      <p className="note">Status: {app.status}</p>

      {app.appointment && (
        <div className="appt-box">
          <strong>Your biometric appointment</strong>
          <p>
            {new Date(app.appointment.date).toLocaleDateString("de-DE")} at {app.appointment.time}, {app.appointment.place}
          </p>
        </div>
      )}

      {app.comments.length === 0 ? (
        <p className="note">No comments yet. They appear here as soon as the office writes to you.</p>
      ) : (
        app.comments.map((c) => (
          <div className="comment" key={c.id}>
            <small>{authorLabel[c.author]} · {new Date(c.createdAt).toLocaleString("de-DE")}</small>
            <p>{c.text}</p>
          </div>
        ))
      )}
    </div>
  );
}