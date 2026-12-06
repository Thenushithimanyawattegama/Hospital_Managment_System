import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import "./Login.css";

export default function Login() {
  const navigate = useNavigate();

  const [role, setRole] = useState("admin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    // 1. Hardcoded routes for Doctor and Lab
    if (role === "doctor") {
      navigate("/doctor-login");
      return;
    }
    if (role === "laboratory") {
      navigate("/lab-login");
      return;
    }

    try {
      // Connects to http://localhost:5000/auth/login
      const response = await API.post("/auth/login", { email, password });

      if (response.data.success) {
        const loggedInUser = response.data.user;

        if (loggedInUser.role !== role) {
          alert(`Login failed: ${role.toUpperCase()} accounts are not allowed to log in here.`);
          return;
        }

        localStorage.setItem("user", JSON.stringify(loggedInUser));

        if (loggedInUser.role === "admin") {
          navigate("/admin-dashboard");
        } else if (loggedInUser.role === "nurse") {
          navigate("/nurse-portal");
        } else if (loggedInUser.role === "pharmacy") {
          navigate("/pharmacy-dashboard");
        } else {
          navigate(`/${loggedInUser.role}-dashboard`);
        }
      }
    } catch (error) {
      console.error("Frontend Login Error:", error);
      
      // Pull error message from backend if available, otherwise show fallback connection message
      const errorMsg = error.response?.data?.message || "Login failed: සේවාදායකය සමඟ සම්බන්ධ විය නොහැක.";
      alert(errorMsg);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>🏥 Hospital Management System</h1>
        <p>Welcome Back</p>

        <div className="button-group">
          <button type="button" className={role === "admin" ? "active" : ""} onClick={() => setRole("admin")}>
            👨‍💼 Admin
          </button>
          <button type="button" className={role === "doctor" ? "active" : ""} onClick={() => setRole("doctor")}>
            👨‍⚕️ Doctor
          </button>
          <button type="button" className={role === "laboratory" ? "active" : ""} onClick={() => setRole("laboratory")}>
            🧪 Laboratory
          </button>
          <button type="button" className={role === "pharmacy" ? "active" : ""} onClick={() => setRole("pharmacy")}>
            💊 Pharmacy
          </button>
          <button type="button" className={role === "nurse" ? "active" : ""} onClick={() => setRole("nurse")}>
            👩‍⚕️ Nurse
          </button>
        </div>

        <form className="login-form" onSubmit={handleLogin}>
          <h2>{role.toUpperCase()} LOGIN</h2>

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="login-btn">
            Login →
          </button>
        </form>
      </div>
    </div>
  );
}