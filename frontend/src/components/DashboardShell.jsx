import { Link, useLocation, useNavigate } from "react-router-dom";
import { getUser, logout } from "../api";
import TreeTracker from "./TreeTracker";

function getCurrentPage(pathname, title) {
  if (pathname === "/profile") return "My Profile";
  if (pathname === "/user") return "Featured Sites";
  if (pathname.startsWith("/fundraiser/")) return "Fundraiser Details";
  if (pathname === "/apply-organization") return "Apply as an Organization";
  if (pathname === "/admin") return "Admin Dashboard";
  if (pathname === "/admin/sites/new") return "Add a Reforestation Site";
  if (/^\/admin\/sites\/[^/]+\/edit$/.test(pathname)) return "Edit a Reforestation Site";
  if (pathname === "/organization") return "Organization Dashboard";
  return title;
}

export default function DashboardShell({ title, actions, children }) {
  const nav = useNavigate();
  const { pathname } = useLocation();
  const user = getUser();
  const currentPage = getCurrentPage(pathname, title);
  return (
    <>
      <div className="topbar split dashboard-topbar">
        <Link to="/" className="brand" style={{ textDecoration: "none" }}>Berdeng Gubat</Link>
        <div className="dashboard-account">
          <span className="badge">{user?.role}</span>
          <span>{user?.firstName}</span>
          <div className="dashboard-account-actions">
            <Link to="/profile" className="btn ghost sm">Profile</Link>
            <button type="button" className="btn sm" onClick={() => { logout(); nav("/login"); }}>Logout</button>
          </div>
        </div>
      </div>
      <div className="shell">
        <div className="current-page-indicator" aria-label="Current page">
          <span>{user?.role || "Account"}</span>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{currentPage}</span>
        </div>
        <div className="titlerow"><h2>{title}</h2><div>{actions}</div></div>
        {(user?.role === "USER" || user?.role === "ORGANIZATION") && (
          <TreeTracker userId={user.userId} role={user.role} variant="profile" />
        )}
        {children}
      </div>
    </>
  );
}