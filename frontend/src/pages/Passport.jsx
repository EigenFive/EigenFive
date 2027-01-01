import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppState } from "../AppState";
import { fmtDate, formatSize } from "../flow";

// Sample data: the real version reads the passport with OCR.
const FAKE_SCAN = {
  surname: "Rao",
  givenNames: "Meera",
  birthDate: "2000-03-14",
  nationality: "Indian",
  passportNumber: "X1234567",
  passportExpiry: "2031-05-12",
};
const rows = [
  ["Surname", "surname"],
  ["Given names", "givenNames"],
  ["Date of birth", "birthDate"],
  ["Nationality", "nationality"],
  ["Passport number", "passportNumber"],
  ["Valid until", "passportExpiry"],
];

export default function Passport() {
  const { state, update } = useAppState();
  const navigate = useNavigate();
  const [reading, setReading] = useState(false);
  const passport = state.passport || null;

  function onPick(e) {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    if (passport) URL.revokeObjectURL(passport.file.url);
    const url = URL.createObjectURL(file);
    setReading(true);
    setTimeout(() => {
      update({
        passport: { file: { name: file.name, size: file.size, url }, data: FAKE_SCAN },
        application: undefined,
      });
      setReading(false);
    }, 900);
  }

  function remove() {
    URL.revokeObjectURL(passport.file.url);
    update({ passport: null, application: undefined });
  }

  return (
    <>
      <h1>Upload your passport</h1>
      <p className="lead">We read your passport to fill in the application for you. You can correct everything on the next page.</p>

      <div className="card">
        {reading && <p role="status">Reading your passport...</p>}

        {!reading && !passport && (
          <div className="file-row">
            <div className="file-meta">
              <strong>Passport photo page</strong>
              <small>PDF or image</small>
            </div>
            <input id="passport-file" className="file-input" type="file" accept="application/pdf,image/*" onChange={onPick} />
            <label htmlFor="passport-file" className="file-btn">Upload</label>
          </div>
        )}

        {!reading && passport && (
          <>
            <div className="file-row">
              <div className="file-meta">
                <strong>{passport.file.name}</strong>
                <small>{formatSize(passport.file.size)}</small>
              </div>
              <a className="btn-link" href={passport.file.url} target="_blank" rel="noreferrer">View</a>
              <button type="button" onClick={remove}>Delete</button>
            </div>
            <table className="scan-table">
              <tbody>
                {rows.map(([label, key]) => (
                  <tr key={key}>
                    <th scope="row">{label}</th>
                    <td>{key.includes("Date") || key === "passportExpiry" ? fmtDate(passport.data[key]) : passport.data[key]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="note">Sample data for the demo. The real version reads your own passport.</p>
          </>
        )}

        <div className="row">
          <button type="button" onClick={() => navigate("/checklist")}>Back</button>
          <button type="button" className="primary" disabled={!passport || reading} onClick={() => navigate("/application")}>Continue</button>
        </div>
      </div>
    </>
  );
}