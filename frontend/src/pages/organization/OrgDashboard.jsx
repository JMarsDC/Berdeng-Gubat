import { useEffect, useState } from "react";
import { get, post, put, getUser } from "../../api";
import DashboardShell from "../../components/DashboardShell";

function AvailableSite({ s, org, onDone }) {
  const [desc, setDesc] = useState(s.description || "");
  const [target, setTarget] = useState("");
  const [msg, setMsg] = useState("");

  const create = async () => {
    try {
      await put(`/sites/${s.siteId}/description`, { description: desc });   // save the edited description
      await post("/fundraisers", {
        title: s.siteName,
        targetAmount: Number(target),
        organization: { orgId: org.orgId },
        site: { siteId: s.siteId },
      });
      onDone();   // the site is now hidden from this list
    } catch (e) { setMsg(e.message); }
  };

  return (
    <div className="fcard">
      <span className="badge">{s.municipality}, {s.province}</span>
      <h3>{s.siteName}</h3>
      <small>Region {s.region} · {s.targetTrees.toLocaleString()} target trees</small>
      <div className="form" style={{ marginTop: 10 }}>
        <textarea rows="3" value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Description / announcement" />
        <input type="number" min="1" placeholder="Fundraising goal (₱)" value={target} onChange={(e) => setTarget(e.target.value)} />
        <button className="btn" onClick={create}>Create a Fundraiser</button>
        {msg && <p className="err">{msg}</p>}
      </div>
    </div>
  );
}

export default function OrgDashboard() {
  const user = getUser();
  const [org, setOrg] = useState(null);
  const [sites, setSites] = useState([]);
  const [mine, setMine] = useState([]);

  const load = async () => {
    const orgs = await get("/organizations/user/" + user.userId);
    const o = orgs.find((x) => x.verificationStatus === "VERIFIED");
    setOrg(o || null);
    setSites(await get("/sites/available"));
    if (o) setMine(await get("/fundraisers/org/" + o.orgId));
  };
  useEffect(() => { load().catch(() => {}); }, []);

  return (
    <DashboardShell title={org ? org.orgName : "Organization Dashboard"}>
      {!org && <p className="err">No verified organization found for this account.</p>}
      <h3>Available sites</h3>
      {sites.length === 0 && <p>No available sites right now.</p>}
      <div className="grid">
        {org && sites.map((s) => <AvailableSite key={s.siteId} s={s} org={org} onDone={load} />)}
      </div>

      <div className="section">
        <h3>My fundraisers</h3>
        {mine.length === 0 && <p>None yet.</p>}
        {mine.map((f) => (
          <p key={f.fundraiserId}><b>{f.title}</b> · ₱{f.currentAmount.toLocaleString()} / ₱{f.targetAmount.toLocaleString()} <span className="badge">{f.status}</span></p>
        ))}
      </div>
    </DashboardShell>
  );
}