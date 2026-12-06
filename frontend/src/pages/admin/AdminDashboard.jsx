import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { get, del } from "../../api";
import DashboardShell from "../../components/DashboardShell";
import PendingOrgs from "../../components/PendingOrgs";

export default function AdminDashboard() {
  const [sites, setSites] = useState([]);
  const [msg, setMsg] = useState("");

  const load = () => get("/sites").then(setSites).catch((e) => setMsg(e.message));
  useEffect(() => { load(); }, []);

  const remove = async (id) => {
    try { await del("/sites/" + id); load(); } catch (e) { setMsg(e.message); }
  };

  return (
    <DashboardShell title="Admin Dashboard"
      actions={<Link to="/admin/sites/new" className="btn sm">+ Add Site</Link>}>
      <h3>Created sites</h3>
      {msg && <p className="err">{msg}</p>}
      {sites.length === 0 && <p>No sites yet. Add one!</p>}
      <div className="grid">
        {sites.map((s) => (
          <div className="fcard" key={s.siteId}>
            <span className="badge">{s.municipality}, {s.province}</span>
            <h3>{s.siteName}</h3>
            <p className="desc">{s.description || "No description yet."}</p>
            <small>Region {s.region} · {s.targetTrees.toLocaleString()} trees</small>
            <p>
              <Link to={`/admin/sites/${s.siteId}/edit`} className="btn ghost sm">Edit</Link>{" "}
              <button onClick={() => remove(s.siteId)}>Delete</button>
            </p>
          </div>
        ))}
      </div>
      <div className="section"><PendingOrgs /></div>
    </DashboardShell>
  );
}