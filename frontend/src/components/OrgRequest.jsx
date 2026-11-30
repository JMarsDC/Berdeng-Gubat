import { useEffect, useState } from "react";
import { get, post, getUser } from "../api";

export default function OrgRequest() {
  const user = getUser();
  const [f, setF] = useState({ orgName: "", contactNumber: "", address: "" });
  const [list, setList] = useState([]);
  const [msg, setMsg] = useState("");

  const load = () => get("/organizations/user/" + user.userId).then(setList).catch(() => {});
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      await post("/organizations", { ...f, user: { userId: user.userId } });
      setMsg("Application sent! Waiting for admin approval.");
      load();
    } catch (err) { setMsg(err.message); }
  };

  return (
    <div>
      <h3>Apply as an Organization</h3>
      <form onSubmit={submit} className="auth" style={{ display: "block", margin: 0, padding: 0 }}>
        <input placeholder="Organization name" onChange={(e) => setF({ ...f, orgName: e.target.value })} required />
        <input placeholder="Contact number" style={{ marginTop: 8 }} onChange={(e) => setF({ ...f, contactNumber: e.target.value })} required />
        <input placeholder="Address" style={{ marginTop: 8 }} onChange={(e) => setF({ ...f, address: e.target.value })} />
        <button className="btn" type="submit">Submit request</button>
      </form>
      {msg && <p>{msg}</p>}
      {list.map((o) => <p key={o.orgId}>{o.orgName}: <b>{o.verificationStatus}</b></p>)}
      <p style={{ opacity: .7 }}>After approval, log out and log in again to get your Organization dashboard.</p>
    </div>
  );
}