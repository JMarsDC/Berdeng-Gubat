import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { get, post, getUser } from "../../api";
import DashboardShell from "../../components/DashboardShell";

export default function ApplyOrganization() {
  const user = getUser();
  const [f, setF] = useState({ orgName: "", contactNumber: "", address: "" });
  const [list, setList] = useState([]);
  const [msg, setMsg] = useState("");

  const load = () => get("/organizations/user/" + user.userId).then(setList).catch(() => {});
  useEffect(() => { load(); }, []);
  const change = (e) => setF({ ...f, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await post("/organizations", { ...f, user: { userId: user.userId } });
      setMsg("Application sent! Waiting for admin approval.");
      load();
    } catch (err) { setMsg(err.message); }
  };

  return (
    <DashboardShell title="Apply as an Organization" actions={<Link to="/user" className="back">← Back</Link>}>
      <form className="form" onSubmit={submit}>
        <input name="orgName" placeholder="Organization name" onChange={change} required />
        <input name="contactNumber" placeholder="Contact number" onChange={change} required />
        <input name="address" placeholder="Address" onChange={change} />
        <button className="btn" type="submit">Submit request</button>
      </form>
      {msg && <p>{msg}</p>}

      <h3>Your applications</h3>
      {list.length === 0 && <p>None yet.</p>}
      {list.map((o) => <p key={o.orgId}>{o.orgName}: <span className="badge">{o.verificationStatus}</span></p>)}
      <p className="sub">After approval, log out and log in again to open your Organization dashboard.</p>
    </DashboardShell>
  );
}