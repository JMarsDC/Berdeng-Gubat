import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { get, post, getUser } from "../../api";
import DashboardShell from "../../components/DashboardShell";
import "./ApplyOrganization.css";

const EMPTY = { orgName: "", contactNumber: "", address: "" };

const STATUS = {
  PENDING: { label: "Pending review", cls: "pending" },
  APPROVED: { label: "Approved", cls: "approved" },
  VERIFIED: { label: "Approved", cls: "approved" },
  REJECTED: { label: "Rejected", cls: "rejected" },
};

export default function ApplyOrganization() {
  const user = getUser();
  const [f, setF] = useState(EMPTY);
  const [list, setList] = useState([]);
  const [msg, setMsg] = useState(null); // { type: "ok" | "err", text }
  const [sending, setSending] = useState(false);

  const load = () =>
    get("/organizations/user/" + user.userId).then(setList).catch(() => {});
  useEffect(() => { load(); }, []);

  const change = (e) => setF({ ...f, [e.target.name]: e.target.value });

  const hasPending = list.some(
    (o) => String(o.verificationStatus).toUpperCase() === "PENDING"
  );

  const submit = async (e) => {
    e.preventDefault();
    setSending(true);
    setMsg(null);
    try {
      await post("/organizations", { ...f, user: { userId: user.userId } });
      setMsg({ type: "ok", text: "Application sent. An admin will review it soon." });
      setF(EMPTY);
      load();
    } catch (err) {
      setMsg({ type: "err", text: err.message || "Couldn't send the application. Try again." });
    } finally {
      setSending(false);
    }
  };

  return (
    <DashboardShell
      title="Apply as an Organization"
      actions={<Link to="/user" className="back">← Back</Link>}
    >

      <div className="orq">
        <section className="orq-card">
          <h3 className="orq-title">Organization details</h3>
          <p className="orq-sub">
            Tell us who you are. Admins check these details before approving.
          </p>

          <form onSubmit={submit} className="orq-form">
            <label className="orq-field">
              <span>Organization name</span>
              <input
                name="orgName"
                value={f.orgName}
                onChange={change}
                placeholder="e.g. Cebu Green Volunteers"
                required
              />
            </label>

            <label className="orq-field">
              <span>Contact number</span>
              <input
                name="contactNumber"
                type="tel"
                value={f.contactNumber}
                onChange={change}
                placeholder="09XX XXX XXXX"
                required
              />
            </label>

            <label className="orq-field">
              <span>
                Address <em>optional</em>
              </span>
              <input
                name="address"
                value={f.address}
                onChange={change}
                placeholder="Street, city, province"
              />
            </label>

            {msg && <p className={"orq-msg " + msg.type}>{msg.text}</p>}

            <button className="orq-btn" type="submit" disabled={sending || hasPending}>
              {sending ? "Sending…" : "Send application"}
            </button>
            {hasPending && (
              <p className="orq-hint">You already have an application under review.</p>
            )}
          </form>
        </section>

        <section className="orq-card">
          <h3 className="orq-title">Your applications</h3>

          {list.length === 0 ? (
            <p className="orq-empty">No applications yet. Fill in the form to apply.</p>
          ) : (
            <ul className="orq-list">
              {list.map((o) => {
                const s = STATUS[String(o.verificationStatus).toUpperCase()] || {
                  label: o.verificationStatus,
                  cls: "pending",
                };
                return (
                  <li key={o.orgId}>
                    <span className="orq-name">{o.orgName}</span>
                    <span className={"orq-pill " + s.cls}>{s.label}</span>
                  </li>
                );
              })}
            </ul>
          )}

          <p className="orq-note">
            Once approved, log out and log back in to open your Organization dashboard.
          </p>
        </section>
      </div>
    </DashboardShell>
  );
}