import { createContext, useContext, useState } from "react";

const SubscriptionContext = createContext(null);
const KEY = "eigenfive-demo-subscription";

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY));
  } catch {
    return null;
  }
}

export function SubscriptionProvider({ children }) {
  const [subscription, setSubscription] = useState(load);

  function subscribe(plan) {
    const now = new Date();
    const until = new Date(now);
    until.setFullYear(until.getFullYear() + 1);
    const s = { plan, paidAt: now.toISOString(), validUntil: until.toISOString() };
    localStorage.setItem(KEY, JSON.stringify(s));
    setSubscription(s);
  }

  function cancel() {
    localStorage.removeItem(KEY);
    setSubscription(null);
  }

  return (
    <SubscriptionContext.Provider value={{ subscription, subscribe, cancel }}>
      {children}
    </SubscriptionContext.Provider>
  );
}

export const useSubscription = () => useContext(SubscriptionContext);