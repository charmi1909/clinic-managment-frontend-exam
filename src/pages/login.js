import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";
import "./login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await API.post("/auth/login", {
        email: email.trim(),
        password: password.trim()
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      const role = res.data.user.role;

      if (role === "admin") navigate("/admin");
      else if (role === "patient") navigate("/patient");
      else if (role === "receptionist") navigate("/reception");
      else if (role === "doctor") navigate("/doctor");
      else alert("Unknown role");

    } catch (err) {
      const msg = err.response?.data?.error || "Login failed";
      alert(msg);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Clinic CMS</h2>
        <p>Login to your account</p>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        <button disabled={!email || !password} onClick={handleLogin}>
          Login
        </button>
      </div>
    </div>
  );
}