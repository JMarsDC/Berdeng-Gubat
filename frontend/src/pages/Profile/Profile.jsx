import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { get, put, getUser, saveUser, homeFor } from "../../api";
import DashboardShell from "../../components/DashboardShell";

export default function Profile() {
  const stored = getUser();
  const [f, setF] = useState({
    firstName: stored?.firstName || "",
    lastName: stored?.lastName || "",
    email: stored?.email || "",
    contactNo: stored?.contactNo || "",
    password: "",
  });
  const [editing, setEditing] = useState(false);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [organization, setOrganization] = useState(null);
  const [orgForm, setOrgForm] = useState({ orgName: "", contactNumber: "", address: "" });
  const [editingOrganization, setEditingOrganization] = useState(false);
  const [orgLoading, setOrgLoading] = useState(stored?.role === "ORGANIZATION");
  const [orgMsg, setOrgMsg] = useState("");
  const [orgErr, setOrgErr] = useState("");

  useEffect(() => {
    if (!stored?.userId) return;
    get("/users/" + stored.userId)
      .then((u) => {
        setF({
          firstName: u.firstName || "",
          lastName: u.lastName || "",
          email: u.email || "",
          contactNo: u.contactNo || "",
          password: "",
        });
      })
      .catch((e) => setErr(e.message));
  }, [stored?.userId]);

  useEffect(() => {
    if (stored?.role !== "ORGANIZATION" || !stored?.userId) return;
    let cancelled = false;
    get("/organizations/user/" + stored.userId)
      .then((organizations) => {
        const verified = organizations.find((item) => item.verificationStatus === "VERIFIED");
        if (!verified) throw new Error("No verified organization is linked to this account.");
        if (cancelled) return;
        setOrganization(verified);
        setOrgForm({
          orgName: verified.orgName || "",
          contactNumber: verified.contactNumber || "",
          address: verified.address || "",
        });
      })
      .catch((error) => {
        if (!cancelled) setOrgErr(error.message);
      })
      .finally(() => {
        if (!cancelled) setOrgLoading(false);
      });
    return () => { cancelled = true; };
  }, [stored?.role, stored?.userId]);

  const change = (e) => setF({ ...f, [e.target.name]: e.target.value });
  const changeOrganization = (e) => setOrgForm({ ...orgForm, [e.target.name]: e.target.value });

  const save = async (e) => {
    e.preventDefault();
    setMsg("");
    setErr("");
    try {
      const updated = await put("/users/" + stored.userId, {
        firstName: f.firstName,
        lastName: f.lastName,
        contactNo: f.contactNo,
        password: f.password || null,
      });
      saveUser({ ...stored, ...updated });
      setF((prev) => ({ ...prev, password: "" }));
      setEditing(false);
      setMsg("Profile updated successfully!");
    } catch (error) {
      setErr(error.message);
    }
  };

  const saveOrganization = async (e) => {
    e.preventDefault();
    setOrgMsg("");
    setOrgErr("");
    try {
      const updated = await put("/organizations/" + organization.orgId, orgForm);
      setOrganization(updated);
      setOrgForm({
        orgName: updated.orgName || "",
        contactNumber: updated.contactNumber || "",
        address: updated.address || "",
      });
      setEditingOrganization(false);
      setOrgMsg("Organization details updated successfully!");
    } catch (error) {
      setOrgErr(error.message);
    }
  };

  return (
    <DashboardShell
      title="My Profile"
      actions={<Link to={homeFor(stored?.role)} className="back">← Back to Dashboard</Link>}
    >
      <div className="section">
        {msg && <p style={{ color: "var(--green)", fontWeight: 700 }}>{msg}</p>}
        {err && <p className="err">{err}</p>}

        {!editing ? (
          <div className="fcard" style={{ maxWidth: 520 }}>
            <span className="badge">{stored?.role}</span>
            <h3 style={{ marginTop: 10 }}>{f.firstName} {f.lastName}</h3>
            <p><b>Email:</b> {f.email}</p>
            <p><b>Contact No.:</b> {f.contactNo || "Not set"}</p>
            <p><b>Status:</b> {stored?.status}</p>
            <button className="btn sm" onClick={() => { setEditing(true); setMsg(""); }}>
              Edit Profile
            </button>
          </div>
        ) : (
          <form className="form" onSubmit={save}>
            <label>First name</label>
            <input name="firstName" value={f.firstName} onChange={change} required />

            <label>Last name</label>
            <input name="lastName" value={f.lastName} onChange={change} required />

            <label>Email (cannot be changed)</label>
            <input value={f.email} disabled style={{ opacity: 0.65 }} />

            <label>Contact no.</label>
            <input name="contactNo" value={f.contactNo} onChange={change} placeholder="09XXXXXXXXX" />

            <label>New password (leave blank to keep current)</label>
            <input
              name="password"
              type="password"
              value={f.password}
              onChange={change}
              placeholder="At least 6 characters"
            />

            <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
              <button className="btn sm" type="submit">Save Changes</button>
              <button
                className="btn ghost sm"
                type="button"
                onClick={() => { setEditing(false); setErr(""); }}
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {stored?.role === "ORGANIZATION" && (
          <div className="fcard" style={{ maxWidth: 520, marginTop: 16 }}>
            <h3>Organization details</h3>
            {orgMsg && <p style={{ color: "var(--green)", fontWeight: 700 }}>{orgMsg}</p>}
            {orgErr && <p className="err">{orgErr}</p>}
            {orgLoading ? (
              <p>Loading organization details...</p>
            ) : organization && editingOrganization ? (
              <form className="form" onSubmit={saveOrganization}>
                <label>Organization name</label>
                <input name="orgName" value={orgForm.orgName} onChange={changeOrganization} required />

                <label>Contact number</label>
                <input name="contactNumber" value={orgForm.contactNumber} onChange={changeOrganization} required />

                <label>Address</label>
                <input name="address" value={orgForm.address} onChange={changeOrganization} />

                <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
                  <button className="btn sm" type="submit">Save organization details</button>
                  <button
                    className="btn ghost sm"
                    type="button"
                    onClick={() => {
                      setOrgForm({
                        orgName: organization.orgName || "",
                        contactNumber: organization.contactNumber || "",
                        address: organization.address || "",
                      });
                      setEditingOrganization(false);
                      setOrgErr("");
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : organization ? (
              <>
                <p><b>Organization name:</b> {organization.orgName}</p>
                <p><b>Contact number:</b> {organization.contactNumber || "Not set"}</p>
                <p><b>Address:</b> {organization.address || "Not set"}</p>
                <button
                  className="btn sm"
                  type="button"
                  onClick={() => { setEditingOrganization(true); setOrgMsg(""); }}
                >
                  Edit organization details
                </button>
              </>
            ) : null}
          </div>
        )}
      </div>
    </DashboardShell>
  );
}