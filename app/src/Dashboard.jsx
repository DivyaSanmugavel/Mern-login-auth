import { useEffect, useState } from "react";
import { API } from "./api";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    API("http://localhost:5000/dashboard", "GET")
      .then(setMsg)
      .catch(() => navigate("/login"));
  }, []);

  const logout = async () => {
    await API("http://localhost:5000/logout", "GET");
    navigate("/login");
  };

  return (
    <div>
      <nav>
        <button onClick={logout}>Logout</button>
      </nav>

      <h2>{msg}</h2>
    </div>
  );
}
