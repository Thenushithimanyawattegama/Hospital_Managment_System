import React from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";
import logo from "../assets/logo.png"; // Put your logo in src/assets/logo.png

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <div className="logo">
          <NavLink to="/" className="logo-link">
            <img src={logo} alt="PrimeCare Logo" className="logo-img" />
          </NavLink>
        </div>

        {/* Navigation */}
        <ul className="nav-links">

          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "nav-item active" : "nav-item"
              }
            >
              🏠 Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive ? "nav-item active" : "nav-item"
              }
            >
              ℹ️ About
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/doctors"
              className={({ isActive }) =>
                isActive ? "nav-item active" : "nav-item"
              }
            >
              👨‍⚕️ Doctors
            </NavLink>
          </li>
 <li>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive ? "nav-item active" : "nav-item"
              }
            >
              ℹ️ Contact Us
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/patient/login"
              className={({ isActive }) =>
                isActive ? "nav-item active" : "nav-item"
              }
            >
              🔐 Patient Login
            </NavLink>
          </li>

         

        </ul>

      </div>
    </nav>
  );
}