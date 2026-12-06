import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { post, saveUser, homeFor } from "../api";
import AuthLayout from "../components/AuthLayout";

export default function Login() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      const user = await post("/auth/login", { email, password });
      saveUser(user);
      nav(homeFor(user.role));
    } catch (err) {
      setMsg(err.message);
    }
  };

  return (
    <AuthLayout heroImage="/forest.png" eyebrow="Let's keep growing" title="Welcome back!"
      sub="Sign in to plant a little hope and follow the difference you're making.">
      <form onSubmit={submit}>
        <label>Email</label>
        <input type="email" placeholder="Enter your email" onChange={(e) => setEmail(e.target.value)} required />
        <label>Password</label>
        <input type="password" placeholder="Enter your password" onChange={(e) => setPassword(e.target.value)} required />
        <button className="btn" type="submit">Log in →</button>
        {msg && <p className="err">{msg}</p>}
        <p className="foot">New to Berdeng Gubat? <Link to="/register">Create an account</Link></p>
      </form>
    </AuthLayout>
  );
}