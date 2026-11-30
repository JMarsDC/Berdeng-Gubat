import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { post } from "../api";
import AuthLayout from "../components/AuthLayout";

export default function Register() {
  const nav = useNavigate();
  const [f, setF] = useState({ firstName: "", lastName: "", email: "", contactNo: "", password: "" });
  const [msg, setMsg] = useState("");
  const change = (e) => setF({ ...f, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await post("/auth/register", f);
      alert("Account created! Please log in.");
      nav("/login");
    } catch (err) {
      setMsg(err.message);
    }
  };

  return (
    <AuthLayout eyebrow="Join the movement" title="Create account"
      sub="Every tree you fund helps restore a forest.">
      <form onSubmit={submit}>
        <label>First name</label><input name="firstName" onChange={change} required />
        <label>Last name</label><input name="lastName" onChange={change} required />
        <label>Email</label><input name="email" type="email" onChange={change} required />
        <label>Contact no.</label><input name="contactNo" onChange={change} />
        <label>Password</label><input name="password" type="password" placeholder="At least 6 characters" onChange={change} required />
        <button className="btn" type="submit">Register →</button>
        {msg && <p className="err">{msg}</p>}
        <p className="foot">Already have an account? <Link to="/login">Log in</Link></p>
      </form>
    </AuthLayout>
  );
}