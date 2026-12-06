import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const navigate = useNavigate();

  const [role, setRole] = useState("admin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // =====================================================
    // 🏥 DIRECT NAVIGATION ROLES (Doctor & Laboratory)
    // =====================================================
    if (role === "doctor") {
      navigate("/doctor-login");
      return; // Stop function execution immediately
    }

    if (role === "laboratory") {
      navigate("/lab-login");
      return; // Stop function execution immediately
    }

    // =====================================================
    // 🔐 CREDENTIAL-BASED ROLES (Admin & Pharmacy)
    // =====================================================
    if (role === "admin") {
      if (email === "admin@gmail.com" && password === "1234") {
        const user = {
          id: 1,
          name: "Admin",
          email: email,
          role: "admin",
        };
        localStorage.setItem("user", JSON.stringify(user));
        navigate("/admin-dashboard");
        return;
      }
    }

    if (role === "pharmacy") {
      if (email === "pharmacy@gmail.com" && password === "pharma123") {
        const user = {
          id: 2,
          name: "Pharmacy",
          email: email,
          role: "pharmacy",
        };
        localStorage.setItem("user", JSON.stringify(user));
        navigate("/pharmacy-dashboard");
        return;
      }
    }

    // =====================================================
    // ❌ FALLBACK: If credentials didn't match
    // =====================================================
    alert("Login failed: Invalid credentials ❌");
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>🏥 Hospital Management System</h1>
        <p>Welcome Back</p>

        <div className="button-group">
          <button
            type="button"
            className={role === "admin" ? "active" : ""}
            onClick={() => setRole("admin")}
          >
            👨‍💼 Admin
          </button>

          <button
            type="button"
            className={role === "doctor" ? "active" : ""}
            onClick={() => setRole("doctor")}
          >
            👨‍⚕️ Doctor
          </button>

          <button
            type="button"
            className={role === "laboratory" ? "active" : ""}
            onClick={() => setRole("laboratory")}
          >
            🧪 Laboratory
          </button>

          <button
            type="button"
            className={role === "pharmacy" ? "active" : ""}
            onClick={() => setRole("pharmacy")}
          >
            💊 Pharmacy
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