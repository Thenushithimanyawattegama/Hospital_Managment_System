import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

export default function AdminLogin() {
  const nav = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const adminLogin = (e) => {
    e.preventDefault();

    // ✅ SIMPLE HARDCODE LOGIN
    if (email === "admin@gmail.com" && password === "1234") {
      // 🔥 STORE ROLE
      localStorage.setItem("role", "admin");

      // 🔥 OPTIONAL: STORE USER OBJECT (GOOD PRACTICE)
      localStorage.setItem(
        "user",
        JSON.stringify({
          name: "Admin",
          role: "admin",
        })
      );

      // ✅ REDIRECT
      nav("/admin");
    } else {
      alert("Invalid admin credentials ❌");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Admin Login</h2>

        <form onSubmit={adminLogin} className="login-form">
          <input
            type="email"
            placeholder="Admin Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit" className="login-btn">
            Login
          </button>
        </form>

        <hr />

        <div className="button-group">
          <button onClick={() => nav("/patient-login")}>
            Patient Login
          </button>

          <button onClick={() => nav("/doctor-login")}>
            Doctor Login
          </button>
        </div>
      </div>
    </div>
  );
}