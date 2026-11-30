import { useNavigate } from "react-router-dom";
import { getUser, logout } from "../api";

export default function DashboardShell({ title, children }) {
  const nav = useNavigate();
  const user = getUser();
  return (
    <div className="shell">
      <header>
        <h2>{title}</h2>
        <div>
          {user?.firstName} ({user?.role}){" "}
          <button onClick={() => { logout(); nav("/login"); }}>Logout</button>
        </div>
      </header>
      {children}
    </div>
  );
}