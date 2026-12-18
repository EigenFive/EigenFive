import { createContext, useContext, useState } from "react";
import { initialApplications } from "./mocks/fakeApplications";

const AdminContext = createContext(null);

export function AdminStateProvider({ children }) {
  const [applications, setApplications] = useState(initialApplications);

  const update = (id, fn) =>
    setApplications((list) => list.map((a) => (a.id === id ? fn(a) : a)));

  function addComment(id, text) {
    update(id, (a) => ({
      ...a,
      status: "Waiting for student",
      comments: [
        ...a.comments,
        { id: `c${Date.now()}`, author: "authority", text, createdAt: new Date().toISOString() },
      ],
    }));
  }

  function setAppointment(id, appointment) {
    update(id, (a) => ({ ...a, status: "Appointment set", appointment }));
  }

  return (
    <AdminContext.Provider value={{ applications, addComment, setAppointment }}>
      {children}
    </AdminContext.Provider>
  );
}

export const useAdminState = () => useContext(AdminContext);