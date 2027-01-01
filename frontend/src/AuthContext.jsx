import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);
const KEY = "eigenfive-demo-user";

function loadUser() {
  try {
    return JSON.parse(localStorage.getItem(KEY));
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadUser);

  function login({ role, email, name: givenName }) {
    const name = role === "admin" ? "Ausländerbehörde" : givenName || email.split("@")[0];
    const u = { role, email, name };
    localStorage.setItem(KEY, JSON.stringify(u));
    setUser(u);
    return u;
  }

  function logout() {
    localStorage.removeItem(KEY);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);