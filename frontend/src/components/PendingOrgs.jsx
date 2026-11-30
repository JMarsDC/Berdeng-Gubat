import { useEffect, useState } from "react";
import { get, put, getUser } from "../api";

export default function PendingOrgs() {
  const [list, setList] = useState([]);
  const [adminId, setAdminId] = useState(null);
  const [msg, setMsg] = useState("");

  const load = () => get("/organizations/pending").then(setList);
  useEffect(() => {
    get("/admins/user/" + getUser().userId).then((a) => setAdminId(a.adminId)).catch((e) => setMsg(e.message));
    load();
  }, []);

  const review = async (id, action) => {
    try { await put(`/organizations/${id}/${action}`, { adminId }); load(); }
    catch (e) { setMsg(e.message); }
  };

  return (
    <div>
      <h3>Pending organizations</h3>
      {msg && <p className="err">{msg}</p>}
      {list.length === 0 && <p>No pending requests.</p>}
      {list.map((o) => (
        <div key={o.orgId} style={{ padding: 8, borderBottom: "1px solid #d6d8cf" }}>
          <b>{o.orgName}</b> · {o.contactNumber} · by {o.user?.firstName} {o.user?.lastName}{" "}
          <button onClick={() => review(o.orgId, "approve")}>Approve</button>{" "}
          <button onClick={() => review(o.orgId, "reject")}>Reject</button>
        </div>
      ))}
    </div>
  );
}