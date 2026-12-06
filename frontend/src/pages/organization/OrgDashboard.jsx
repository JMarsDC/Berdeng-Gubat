import { useCallback, useEffect, useState } from "react";
import { get, post, put, del, getUser } from "../../api";
import DashboardShell from "../../components/DashboardShell";
import "./OrgDashboard.css";

const PESO_PER_TREE = 100;
const peso = (n) => "₱" + Number(n || 0).toLocaleString();

function OrganizationSiteCard({ s, org, onDone }) {
  const [desc, setDesc] = useState(s.description || "");
  const [target, setTarget] = useState("");
  const [msg, setMsg] = useState("");

  const create = async () => {
    if (s.existingFundraiser) return;
    try {
      await put(`/sites/${s.siteId}/description`, { description: desc });   // save the edited description
      await post("/fundraisers", {
        title: s.siteName,
        targetAmount: Number(target),
        organization: { orgId: org.orgId },
        site: { siteId: s.siteId },
      });
      await onDone();   // refresh the site card with its new fundraiser
    } catch (e) { setMsg(e.message); }
  };

  return (
    <div className="fcard">
      <span className="badge">{s.municipality}, {s.province}</span>
      <h3>{s.siteName}</h3>
      <small>Region {s.region} · {s.targetTrees.toLocaleString()} target trees</small>
      {s.existingFundraiser ? (
        <div style={{ marginTop: 10 }}>
          <span className="badge">Already has a fundraiser</span>
          <p><b>Fundraiser:</b> {s.existingFundraiser.title}</p>
          <p><b>Status:</b> {s.existingFundraiser.status}</p>
          <p><b>Description:</b> {s.description || "No description provided."}</p>
          <p><b>Latest site update:</b> {s.progressReport || "No site update has been posted yet."}</p>
          <button className="btn" type="button" disabled title="A site can only have one fundraiser">
            Fundraiser already started
          </button>
        </div>
      ) : (
        <div className="form" style={{ marginTop: 10 }}>
          <textarea rows="3" value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Description / announcement" />
          <input type="number" min="1" placeholder="Fundraising goal (₱)" value={target} onChange={(e) => setTarget(e.target.value)} />
          <button className="btn" type="button" onClick={create}>Create a Fundraiser</button>
          {msg && <p className="err">{msg}</p>}
        </div>
      )}
    </div>
  );
}

function FundraiserSiteDetails({ site }) {
  if (!site) {
    return (
      <div className="stat" style={{ margin: "12px 0" }}>
        <h4 style={{ marginTop: 0 }}>Site details</h4>
        <p>Site details are unavailable for this fundraiser.</p>
      </div>
    );
  }

  const location = [site.municipality, site.province].filter(Boolean).join(", ");

  return (
    <div className="stat" style={{ margin: "12px 0" }}>
      <h4 style={{ marginTop: 0 }}>Site details</h4>
      <p><b>Site name:</b> {site.siteName || "Not provided"}</p>
      <p><b>Location:</b> {location || "Not provided"}</p>
      <p><b>Region:</b> {site.region || "Not provided"}</p>
      <p><b>Target trees:</b> {site.targetTrees != null ? Number(site.targetTrees).toLocaleString() : "Not provided"}</p>
      <p><b>Description:</b> {site.description || "No description provided."}</p>
      <p><b>Latest site update:</b> {site.progressReport || "No site update has been posted yet."}</p>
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
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editTarget, setEditTarget] = useState("");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  const load = useCallback(async (isCurrent = () => true) => {
    const orgs = await get("/organizations/user/" + user.userId);
    const o = orgs.find((x) => x.verificationStatus === "VERIFIED");
    const [allSites, allFundraisers, fundraisers] = await Promise.all([
      get("/sites"),
      get("/fundraisers"),
      o ? get("/fundraisers/org/" + o.orgId) : Promise.resolve([]),
    ]);
    if (!isCurrent()) return;
    const fundraiserBySiteId = new Map();
    allFundraisers.forEach((fundraiser) => {
      const siteId = fundraiser.site?.siteId;
      if (siteId != null && !fundraiserBySiteId.has(siteId)) {
        fundraiserBySiteId.set(siteId, fundraiser);
      }
    });
    setOrg(o || null);
    setSites(allSites.map((site) => ({
      ...site,
      existingFundraiser: fundraiserBySiteId.get(site.siteId) || null,
    })));
    setMine(fundraisers);
  }, [user.userId]);

  useEffect(() => {
    let current = true;
    Promise.resolve()
      .then(() => load(() => current))
      .catch((error) => {
        if (current) setMsg(error.message);
      });
    return () => { current = false; };
  }, [load]);

  const startEditing = (fundraiser) => {
    setEditingId(fundraiser.fundraiserId);
    setEditTitle(fundraiser.title);
    setEditTarget(String(fundraiser.targetAmount));
    setMsg("");
  };

  const saveFundraiser = async (e, fundraiser) => {
    e.preventDefault();
    setSaving(true);
    setMsg("");
    try {
      const updated = await put(`/fundraisers/${fundraiser.fundraiserId}`, {
        title: editTitle,
        targetAmount: Number(editTarget),
      });
      setMine((current) => current.map((item) =>
        item.fundraiserId === updated.fundraiserId ? updated : item
      ));
      setEditingId(null);
    } catch (error) {
      setMsg(error.message);
    } finally {
      setSaving(false);
    }
  };

  const deleteFundraiser = async (fundraiser) => {
    if (!window.confirm(`Delete "${fundraiser.title}"? This cannot be undone.`)) return;
    setMsg("");
    try {
      await del(`/fundraisers/${fundraiser.fundraiserId}`);
      setMine((current) => current.filter((item) => item.fundraiserId !== fundraiser.fundraiserId));
    } catch (error) {
      setMsg(error.message);
    }
  };

  return (
    <DashboardShell title={org ? org.orgName : "Organization Dashboard"}>
      {!org && <p className="err">No verified organization found for this account.</p>}
      <h3>All reforestation sites</h3>
      {sites.length === 0 && <p>No sites have been created yet.</p>}
      <div className="grid">
        {org && sites.map((s) => <OrganizationSiteCard key={s.siteId} s={s} org={org} onDone={load} />)}
      </div>

      <div className="section">
        <h3>My fundraisers</h3>
        {msg && <p className="err">{msg}</p>}
        {mine.length === 0 && <p>None yet.</p>}
        {mine.map((f) => (
          <div className="fcard" key={f.fundraiserId}>
            {editingId === f.fundraiserId ? (
              <form className="form" onSubmit={(e) => saveFundraiser(e, f)}>
                <label htmlFor={`fundraiser-title-${f.fundraiserId}`}>Title</label>
                <input
                  id={`fundraiser-title-${f.fundraiserId}`}
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  required
                />
                <label htmlFor={`fundraiser-target-${f.fundraiserId}`}>Goal amount (PHP)</label>
                <input
                  id={`fundraiser-target-${f.fundraiserId}`}
                  type="number"
                  min={Math.max(0.01, Number(f.currentAmount) + 0.01)}
                  step="0.01"
                  value={editTarget}
                  onChange={(e) => setEditTarget(e.target.value)}
                  required
                />
                <div style={{ display: "flex", gap: 8 }}>
                  <button className="btn ghost sm" type="submit" disabled={saving}>
                    {saving ? "Saving..." : "Save changes"}
                  </button>
                  <button className="btn sm" type="button" onClick={() => setEditingId(null)} disabled={saving}>
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <>
                <h3>{f.title}</h3>
                <p>₱{Number(f.currentAmount).toLocaleString()} raised / ₱{Number(f.targetAmount).toLocaleString()}</p>
                <span className="badge">{f.status}</span>
                <FundraiserSiteDetails site={f.site} />
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12 }}>
                  <button className="btn ghost sm" type="button" onClick={() => startEditing(f)}>Edit</button>
                  <button
                    className="btn ghost sm"
                    type="button"
                    onClick={() => deleteFundraiser(f)}
                    disabled={Number(f.currentAmount) > 0}
                    title={Number(f.currentAmount) > 0 ? "Fundraisers with donations cannot be deleted" : undefined}
                  >
                    Delete
                  </button>
                </div>
                {Number(f.currentAmount) > 0 && (
                  <small>Fundraisers with donations cannot be deleted.</small>
                )}
              </>
            )}
          </div>
        ))}
      </div>
    </DashboardShell>
  );
}