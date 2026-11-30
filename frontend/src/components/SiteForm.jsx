import { useEffect, useState } from "react";
import { get, post, del, getUser } from "../api";

const empty = { siteName: "", region: "", province: "", municipality: "", description: "", targetTrees: "" };

export default function SiteForm() {
  const [f, setF] = useState(empty);
  const [adminId, setAdminId] = useState(null);
  const [sites, setSites] = useState([]);
  const [msg, setMsg] = useState("");

  const load = () => get("/sites").then(setSites).catch(() => {});

  useEffect(() => {
    get("/admins/user/" + getUser().userId)
      .then((a) => setAdminId(a.adminId))
      .catch((e) => setMsg(e.message));
    load();
  }, []);

  const change = (e) => setF({ ...f, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await post("/sites", {
        ...f,
        targetTrees: Number(f.targetTrees),
        admin: { adminId },
      });
      setMsg("Site created!");
      setF(empty);
      load();
    } catch (err) {
      setMsg(err.message);
    }
  };

  const remove = async (id) => {
    try {
      await del("/sites/" + id);
      load();
    } catch (err) {
      setMsg(err.message);
    }
  };

  return (
    <div>
      <h3>Create a reforestation site</h3>
      <form onSubmit={submit} className="auth" style={{ display: "block", margin: 0, padding: 0 }}>
        <input name="siteName" placeholder="Site name" value={f.siteName} onChange={change} required />
        <input name="region" placeholder="Region (e.g. VII)" style={{ marginTop: 8 }} value={f.region} onChange={change} required />
        <input name="province" placeholder="Province" style={{ marginTop: 8 }} value={f.province} onChange={change} required />
        <input name="municipality" placeholder="Municipality" style={{ marginTop: 8 }} value={f.municipality} onChange={change} required />
        <input name="targetTrees" type="number" min="1" placeholder="Target trees" style={{ marginTop: 8 }} value={f.targetTrees} onChange={change} required />
        <input name="description" placeholder="Description" style={{ marginTop: 8 }} value={f.description} onChange={change} />
        <button className="btn" type="submit" disabled={!adminId}>Create site</button>
      </form>
      {msg && <p>{msg}</p>}

      <h3>All sites</h3>
      {sites.length === 0 && <p>No sites yet.</p>}
      {sites.map((s) => (
        <div key={s.siteId} style={{ padding: 8, borderBottom: "1px solid #d6d8cf" }}>
          <b>{s.siteName}</b> · {s.municipality}, {s.province} · {s.targetTrees} trees{" "}
          <button onClick={() => remove(s.siteId)}>Delete</button>
        </div>
      ))}
    </div>
  );
}