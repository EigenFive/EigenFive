import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppState } from "../AppState";

export default function Start() {
  const { update } = useAppState();
  const navigate = useNavigate();
  const [process, setProcess] = useState("");
  const [city, setCity] = useState("");

  function start() {
    update({ process, city });
    navigate("/interview");
  }

  return (
    <>
      <h1>Get your residence paperwork ready</h1>
      <p className="lead">
        Answer a few questions once. We prepare a draft form and a checklist for
        your city. You review everything before you submit.
      </p>
      <div className="card">
        <label htmlFor="process">What do you need?</label>
        <select
          id="process"
          required
          value={process}
          onChange={(e) => setProcess(e.target.value)}
        >
          <option value="" disabled>Select</option>
          <option>Residence permit application</option>
          <option>Residence permit extension</option>
        </select>

        <label htmlFor="city">Your city</label>
        <select
          id="city"
          required
          value={city}
          onChange={(e) => setCity(e.target.value)}
        >
          <option value="" disabled>Select</option>
          <option>Darmstadt</option>
          <option>Frankfurt</option>
          <option>Dieburg</option>
        </select>

        <button className="primary" onClick={start} disabled={!process || !city}>
          Start application
        </button>
      </div>
      <p className="note">
        This is a draft helper, not legal advice. The foreigners’ office decides.
      </p>
    </>
  );
}