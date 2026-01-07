import { useState } from "react";
import { API } from "./api";
import { Link } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: ""
  });
  const [msg, setMsg] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await API("http://localhost:5000/register", "POST", form);
      setMsg(res);
    } catch (err) {
      setMsg(err.message);
    }
  };

  return (
    <div>
      <h2>Register</h2>

      <form onSubmit={submit}>
        <input placeholder="Username"
          onChange={e => setForm({ ...form, username: e.target.value })} />

        <input placeholder="Email"
          onChange={e => setForm({ ...form, email: e.target.value })} />

        <input type="password" placeholder="Password"
          onChange={e => setForm({ ...form, password: e.target.value })} />

        <button>Register</button>
      </form>

      <p>{msg}</p>

      <p>
        Already registered? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}
