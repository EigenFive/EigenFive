import { useState } from "react";
import { useSubscription } from "../SubscriptionState";

const PRICE = 20;
const empty = { name: "", card: "", expiry: "", cvc: "" };
const fmtDate = (iso) => new Date(iso).toLocaleDateString("de-DE");

const formatCard = (v) => v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
const formatExpiry = (v) => {
  const d = v.replace(/\D/g, "").slice(0, 4);
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
};

function validate({ name, card, expiry, cvc }) {
  if (!name.trim()) return "Enter the name on the card.";
  if (card.replace(/\D/g, "").length !== 16) return "The card number needs 16 digits.";
  const m = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(expiry);
  if (!m) return "Enter the expiry date as MM/YY.";
  const firstOfNextMonth = new Date(2000 + Number(m[2]), Number(m[1]), 1);
  if (firstOfNextMonth <= new Date()) return "This card has expired.";
  if (!/^\d{3,4}$/.test(cvc)) return "The security code has 3 or 4 digits.";
  return "";
}

export default function Subscription() {
  const { subscription, subscribe, cancel } = useSubscription();
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [paid, setPaid] = useState(false);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  function pay(e) {
    e.preventDefault();
    const message = validate(form);
    if (message) {
      setError(message);
      return;
    }
    setError("");
    setBusy(true);
    setTimeout(() => {
      subscribe("full");
      setForm(empty);
      setBusy(false);
      setPaid(true);
    }, 800);
  }

  return (
    <>
      <h1>Subscription</h1>
      <p className="lead">
        Choose how much help you want. The checklist is free. The full application adds the AI check,
        comments from the Ausländerbehörde and your appointment in one place.
      </p>

      {subscription ? (
        <div className="card plan-status" role="status">
          <strong>Full application is active</strong>
          <p className="note">Valid until {fmtDate(subscription.validUntil)}. Paid on {fmtDate(subscription.paidAt)}.</p>
          {paid && <p className="pay-ok">Payment received. Thank you!</p>}
          <div className="row">
            <button type="button" onClick={() => { cancel(); setPaid(false); }}>Cancel subscription</button>
          </div>
        </div>
      ) : (
        <div className="card plan-status">
          <strong>Your plan: Basic (free)</strong>
          <p className="note">Upgrade to the full application to use the AI check, comments and appointment.</p>
        </div>
      )}

      <div className="plans">
        <div className="card plan">
          <h2 className="card-title">Basic</h2>
          <p className="price">Free</p>
          <ul>
            <li>Checklist of documents for your city</li>
            <li>Deadline reminder</li>
            <li>Draft form to download</li>
          </ul>
        </div>
        <div className={`card plan ${subscription ? "current" : "featured"}`}>
          <h2 className="card-title">Full application</h2>
          <p className="price">€{PRICE} <span>per year</span></p>
          <ul>
            <li>Everything in Basic</li>
            <li>AI check of your documents</li>
            <li>Comments from the Ausländerbehörde</li>
            <li>Biometric appointment in the portal</li>
          </ul>
          {subscription && <p className="note">Current plan</p>}
        </div>
      </div>

      {!subscription && (
        <form className="card pay-form" onSubmit={pay} noValidate>
          <h2 className="card-title">Payment</h2>
          <p className="note">Demo only: no payment is made and nothing is saved. Do not enter real card details.</p>

          <label htmlFor="pay-name">Name on card</label>
          <input id="pay-name" type="text" value={form.name} onChange={set("name")} autoComplete="off" />

          <label htmlFor="pay-card">Card number</label>
          <input id="pay-card" type="text" inputMode="numeric" placeholder="4242 4242 4242 4242" value={form.card} onChange={(e) => setForm({ ...form, card: formatCard(e.target.value) })} autoComplete="off" />

          <div className="pay-row">
            <div>
              <label htmlFor="pay-exp">Expiry (MM/YY)</label>
              <input id="pay-exp" type="text" inputMode="numeric" placeholder="12/29" value={form.expiry} onChange={(e) => setForm({ ...form, expiry: formatExpiry(e.target.value) })} autoComplete="off" />
            </div>
            <div>
              <label htmlFor="pay-cvc">Security code</label>
              <input id="pay-cvc" type="text" inputMode="numeric" maxLength={4} placeholder="123" value={form.cvc} onChange={(e) => setForm({ ...form, cvc: e.target.value.replace(/\D/g, "") })} autoComplete="off" />
            </div>
          </div>

          {error && <p className="pay-error" role="alert">{error}</p>}

          <button type="submit" className="primary" disabled={busy}>
            {busy ? "Processing..." : `Pay €${PRICE}`}
          </button>
          <p className="note">The price is a draft and will be agreed with the Ausländerbehörde.</p>
        </form>
      )}
    </>
  );
}