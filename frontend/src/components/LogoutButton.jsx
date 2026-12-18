import { useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";

export default function LogoutButton() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  if (!user) return null;

  return (
    <button
      type="button"
      className="logout-btn"
      onClick={() => {
        logout();
        navigate("/login");
      }}
    >
      Log out ({user.name})
    </button>
  );
}