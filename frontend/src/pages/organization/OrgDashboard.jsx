import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { get, post, put, getUser } from "../../api";
import DashboardShell from "../../components/DashboardShell";
import "./OrgDashboard.css";

const PESO_PER_TREE = 100;
const peso = (n) => "₱" + Number(n || 0).toLocaleString();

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

function MyFundraiser({ f }) {
  const raised = Number(f.currentAmount) || 0;
  const goal = Number(f.targetAmount) || 0;
  const pct = goal > 0 ? Math.min(100, Math.round((raised / goal) * 100)) : 0;
  const trees = Math.floor(raised / PESO_PER_TREE);
  const status = String(f.status || "").toUpperCase();
  const place = [f.site?.municipality, f.site?.province].filter(Boolean).join(", ");

  return (
    <li>
      <Link to={`/fundraiser/${f.fundraiserId}`} className="mf-row">
        <div className="mf-main">
          <div className="mf-titleline">
            <span className="mf-title">{f.title}</span>
            <span className={"mf-status " + status.toLowerCase()}>
              {status.charAt(0) + status.slice(1).toLowerCase()}
            </span>
          </div>
          {place && <span className="mf-place">{place}</span>}
        </div>

        <div className="mf-progress">
          <div className="mf-amounts">
            <strong>{peso(raised)}</strong>
            <span>of {peso(goal)}</span>
          </div>
          <div
            className="mf-bar"
            role="progressbar"
            aria-valuenow={pct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`${pct}% funded`}
          >
            <div style={{ width: pct + "%" }} />
          </div>
          <div className="mf-foot">
            <span>{pct}% funded</span>
            <span>{trees.toLocaleString()} {trees === 1 ? "tree" : "trees"}</span>
          </div>
        </div>
      </Link>
    </li>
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

      <section className="mf">
        <header className="mf-head">
          <h3>My fundraisers</h3>
          {mine.length > 0 && <span className="mf-count">{mine.length}</span>}
        </header>

        {mine.length === 0 ? (
          <p className="mf-empty">
            You haven't started a fundraiser yet. Pick a site above and set a goal to begin.
          </p>
        ) : (
          <ul className="mf-list">
            {mine.map((f) => <MyFundraiser key={f.fundraiserId} f={f} />)}
          </ul>
        )}
      </section>
    </DashboardShell>
  );
}