import { useNavigate } from "react-router-dom";
import { useAppState } from "../AppState";
import { checklistFor, formatSize } from "../flow";

export default function Documents() {
  const { state, update } = useAppState();
  const navigate = useNavigate();
  const docs = state.documents || {};
  const items = checklistFor(state).filter((i) => i.id !== "passport");
  const uploaded = items.filter((i) => docs[i.id]).length;

  function onPick(id, e) {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    if (docs[id]) URL.revokeObjectURL(docs[id].url);
    update({
      documents: { ...docs, [id]: { name: file.name, size: file.size, url: URL.createObjectURL(file) } },
    });
  }

  function remove(id) {
    URL.revokeObjectURL(docs[id].url);
    const next = { ...docs };
    delete next[id];
    update({ documents: next });
  }

  return (
    <>
      <h1>Upload your documents</h1>
      <p className="lead">{uploaded} of {items.length} uploaded. You can view or delete a file after uploading it.</p>

      {items.map((item) => {
        const d = docs[item.id];
        return (
          <div className="drop" key={item.id}>
            <div className="file-meta">
              <strong>{item.label}</strong>
              <small>{d ? `${d.name} · ${formatSize(d.size)}` : item.why}</small>
            </div>
            {d ? (
              <div className="row" style={{ margin: 0 }}>
                <a className="btn-link" href={d.url} target="_blank" rel="noreferrer" aria-label={`View ${item.label}`}>View</a>
                <button type="button" onClick={() => remove(item.id)} aria-label={`Delete ${item.label}`}>Delete</button>
              </div>
            ) : (
              <>
                <input id={`file-${item.id}`} className="file-input" type="file" accept="application/pdf,image/*" onChange={(e) => onPick(item.id, e)} />
                <label htmlFor={`file-${item.id}`} className="file-btn">Upload</label>
              </>
            )}
          </div>
        );
      })}

      <div className="row">
        <button type="button" onClick={() => navigate("/application")}>Back</button>
        <button type="button" className="primary" onClick={() => navigate("/review")}>Continue</button>
      </div>
    </>
  );
}