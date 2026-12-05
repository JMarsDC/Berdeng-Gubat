import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { get, post, getUser } from "../api";
import "./SiteForm.css";

const empty = { siteName: "", region: "", province: "", municipality: "", description: "", targetTrees: "" };

export default function SiteForm() {
  const nav = useNavigate();
  const [f, setF] = useState(empty);
  const [adminId, setAdminId] = useState(null);
  const [msg, setMsg] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    get("/admins/user/" + getUser().userId)
      .then((a) => setAdminId(a.adminId))
      .catch((e) => setMsg(e.message));
  }, []);

  const change = (e) => setF({ ...f, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMsg("");
    try {
      await post("/sites", {
        ...f,
        region: f.region.trim().replace(/^region\s+/i, ""), // avoids "Region Region VII"
        targetTrees: Number(f.targetTrees),
        admin: { adminId },
      });
      nav("/admin");
    } catch (err) {
      setMsg(err.message || "Couldn't create the site. Try again.");
      setSaving(false);
    }
  };

  return (
    <form className="sf" onSubmit={submit}>
      <fieldset className="sf-group">
        <legend>Site</legend>

        <label className="sf-field">
          <span>Site name</span>
          <input name="siteName" value={f.siteName} onChange={change} placeholder="e.g. Carmen Mangrove" required />
        </label>

        <label className="sf-field sf-narrow">
          <span>Target trees</span>
          <input
            name="targetTrees"
            type="number"
            min="1"
            inputMode="numeric"
            value={f.targetTrees}
            onChange={change}
            placeholder="500"
            required
          />
        </label>
      </fieldset>

      <fieldset className="sf-group">
        <legend>Location</legend>

        <div className="sf-row">
          <label className="sf-field">
            <span>Region</span>
            <input name="region" value={f.region} onChange={change} placeholder="VII" required />
          </label>
          <label className="sf-field">
            <span>Province</span>
            <input name="province" value={f.province} onChange={change} placeholder="Cebu" required />
          </label>
          <label className="sf-field">
            <span>Municipality</span>
            <input name="municipality" value={f.municipality} onChange={change} placeholder="Carmen" required />
          </label>
        </div>
      </fieldset>

      <fieldset className="sf-group">
        <legend>About</legend>

        <label className="sf-field">
          <span>
            Description <em>optional</em>
          </span>
          <textarea
            name="description"
            rows="4"
            value={f.description}
            onChange={change}
            placeholder="What makes this site worth planting? Donors will see this."
          />
          <small>The assigned organization can edit this later.</small>
        </label>
      </fieldset>

      {msg && <p className="sf-err">{msg}</p>}

      <div className="sf-actions">
        <button type="button" className="sf-btn ghost" onClick={() => nav("/admin")}>
          Cancel
        </button>
        <button type="submit" className="sf-btn primary" disabled={!adminId || saving}>
          {saving ? "Creating…" : "Create site"}
        </button>
      </div>
    </form>
  );
}