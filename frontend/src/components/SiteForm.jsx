import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { get, post, put, getUser } from "../api";

const empty = { siteName: "", region: "", province: "", municipality: "", description: "", targetTrees: "" };

export default function SiteForm({ siteId }) {
  const nav = useNavigate();
  const [f, setF] = useState(empty);
  const [adminId, setAdminId] = useState(null);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        if (siteId) {
          const site = await get("/sites/" + siteId);
          if (!cancelled) {
            setF({
              siteName: site.siteName || "",
              region: site.region || "",
              province: site.province || "",
              municipality: site.municipality || "",
              description: site.description || "",
              targetTrees: String(site.targetTrees || ""),
            });
          }
        } else {
          const user = getUser();
          if (!user?.userId) throw new Error("Unable to identify the admin account.");
          const admin = await get("/admins/user/" + user.userId);
          if (!cancelled) setAdminId(admin.adminId);
        }
      } catch (error) {
        if (!cancelled) {
          setMsg(error.message);
          setLoadError(true);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();
    return () => { cancelled = true; };
  }, [siteId]);

  const change = (e) => setF({ ...f, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      const site = { ...f, targetTrees: Number(f.targetTrees) };
      if (siteId) {
        await put("/sites/" + siteId, site);
      } else {
        if (!adminId) throw new Error("Unable to identify the admin account.");
        await post("/sites", { ...site, admin: { adminId } });
      }
      nav("/admin");
    } catch (err) {
      setMsg(err.message || "Couldn't create the site. Try again.");
      setSaving(false);
    }
  };

  return (
    <form className="form" onSubmit={submit}>
      <input name="siteName" placeholder="Site name" value={f.siteName} onChange={change} required />
      <input name="region" placeholder="Region (e.g. VII)" value={f.region} onChange={change} required />
      <input name="province" placeholder="Province" value={f.province} onChange={change} required />
      <input name="municipality" placeholder="Municipality" value={f.municipality} onChange={change} required />
      <input name="targetTrees" type="number" min="1" placeholder="Target trees" value={f.targetTrees} onChange={change} required />
      <textarea name="description" rows="3" placeholder="Description (the organization can edit this later)" value={f.description} onChange={change} />
      <button className="btn" type="submit" disabled={loading || loadError || (!siteId && !adminId)}>
        {siteId ? "Save changes" : "Create site"}
      </button>
      {msg && <p className="err">{msg}</p>}
    </form>
  );
}