import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { get, post, getUser } from "../api";

const empty = { siteName: "", region: "", province: "", municipality: "", description: "", targetTrees: "" };

export default function SiteForm() {
  const nav = useNavigate();
  const [f, setF] = useState(empty);
  const [adminId, setAdminId] = useState(null);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    get("/admins/user/" + getUser().userId).then((a) => setAdminId(a.adminId)).catch((e) => setMsg(e.message));
  }, []);
  const change = (e) => setF({ ...f, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await post("/sites", { ...f, targetTrees: Number(f.targetTrees), admin: { adminId } });
      nav("/admin");
    } catch (err) { setMsg(err.message); }
  };

  return (
    <form className="form" onSubmit={submit}>
      <input name="siteName" placeholder="Site name" value={f.siteName} onChange={change} required />
      <input name="region" placeholder="Region (e.g. VII)" value={f.region} onChange={change} required />
      <input name="province" placeholder="Province" value={f.province} onChange={change} required />
      <input name="municipality" placeholder="Municipality" value={f.municipality} onChange={change} required />
      <input name="targetTrees" type="number" min="1" placeholder="Target trees" value={f.targetTrees} onChange={change} required />
      <textarea name="description" rows="3" placeholder="Description (the organization can edit this later)" value={f.description} onChange={change} />
      <button className="btn" type="submit" disabled={!adminId}>Create site</button>
      {msg && <p className="err">{msg}</p>}
    </form>
  );
}