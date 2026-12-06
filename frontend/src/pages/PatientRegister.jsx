import React, { useState } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";
import "./PatientRegister.css"; // Import the styles below

export default function PatientRegister() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    address: "",
  });

  const change = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const register = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/patients/register", form);
      alert(res.data.message);

      if (res.data.success) {
        navigate("/patient-login");
      }
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Register Failed");
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <div className="register-header">
          <h2>Create Patient Account</h2>
          <p>Please fill in your details to register</p>
        </div>

        <form onSubmit={register} className="register-form">
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="John Doe"
              value={form.name}
              onChange={change}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="name@example.com"
              value={form.email}
              onChange={change}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={change}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="(555) 000-0000"
              value={form.phone}
              onChange={change}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="address">Home Address</label>
            <textarea
              id="address"
              name="address"
              placeholder="Street, City, State, Zip"
              value={form.address}
              onChange={change}
              rows="3"
              required
            />
          </div>

          <button type="submit" className="btn-submit">
            Register Account
          </button>
        </form>

       <div className="register-footer">
  <p>
    Already have an account? <Link to="/patient-login">Sign In</Link>
  </p>
</div>
      </div>
    </div>
  );
}