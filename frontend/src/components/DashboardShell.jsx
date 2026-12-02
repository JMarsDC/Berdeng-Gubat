import { useNavigate } from "react-router-dom";
import { getUser, logout } from "../api";
import TreeTracker from "./TreeTracker";

export default function DashboardShell({ title, actions, children }) {
  const nav = useNavigate();
  const user = getUser();
  return (
    <>
      <div className="topbar split">
        <span className="brand">Berdeng Gubat</span>
        <div>
          <span className="badge">{user?.role}</span> {user?.firstName}{" "}
          <button className="btn sm" onClick={() => { logout(); nav("/login"); }}>Logout</button>
        </div>
      </div>
      <div className="shell">
        <div className="titlerow"><h2>{title}</h2><div>{actions}</div></div>
        {(user?.role === "USER" || user?.role === "ORGANIZATION") && (
          <TreeTracker userId={user.userId} variant="profile" />
        )}
        {children}
      </div>
    </>
  );
}