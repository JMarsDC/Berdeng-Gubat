import { useEffect, useState } from "react";
import { get, put, getUser } from "../api";
import "./PendingOrgs.css";

export default function PendingOrgs() {
  const [list, setList] = useState([]);
  const [adminId, setAdminId] = useState(null);
  const [msg, setMsg] = useState("");
  const [busyId, setBusyId] = useState(null);

  const load = () => get("/organizations/pending").then(setList).catch((e) => setMsg(e.message));

  useEffect(() => {
    get("/admins/user/" + getUser().userId)
      .then((a) => setAdminId(a.adminId))
      .catch((e) => setMsg(e.message));
    load();
  }, []);

  const review = async (id, action) => {
    setBusyId(id);
    setMsg("");
    try {
      await put(`/organizations/${id}/${action}`, { adminId });
      await load();
    } catch (e) {
      setMsg(e.message);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <section className="po">
      <header className="po-head">
        <h3>Pending organizations</h3>
        {list.length > 0 && <span className="po-count">{list.length}</span>}
      </header>

      {msg && <p className="po-err">{msg}</p>}

      {list.length === 0 ? (
        <p className="po-empty">No applications waiting for review.</p>
      ) : (
        <ul className="po-list">
          {list.map((o) => {
            const busy = busyId === o.orgId;
            const applicant = [o.user?.firstName, o.user?.lastName].filter(Boolean).join(" ");
            return (
              <li key={o.orgId} className="po-row">
                <div className="po-info">
                  <span className="po-name">{o.orgName}</span>
                  <dl className="po-meta">
                    <div><dt>Applicant</dt><dd>{applicant || "Unknown"}</dd></div>
                    <div><dt>Contact</dt><dd>{o.contactNumber}</dd></div>
                    {o.address && <div><dt>Address</dt><dd>{o.address}</dd></div>}
                  </dl>
                </div>

                <div className="po-actions">
                  <button
                    className="po-btn reject"
                    disabled={busy || !adminId}
                    onClick={() => review(o.orgId, "reject")}
                  >
                    Reject
                  </button>
                  <button
                    className="po-btn approve"
                    disabled={busy || !adminId}
                    onClick={() => review(o.orgId, "approve")}
                  >
                    {busy ? "Saving…" : "Approve"}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}