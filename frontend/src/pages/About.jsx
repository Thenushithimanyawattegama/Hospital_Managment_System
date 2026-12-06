import React, { useEffect, useState } from "react";
import API from "../services/api";

export default function About() {
  const [content, setContent] = useState({
    about_who_we_are: "Our Hospital Management System is designed to simplify healthcare services by connecting patients, doctors, and administrators in one platform.",
    about_mission: "To provide high-quality healthcare solutions with modern technology, ensuring better patient care and smooth hospital operations.",
    about_vision: "To become a leading digital healthcare platform that enhances patient experience and supports medical professionals worldwide."
  });

  useEffect(() => {
    API.get("/cms/content")
      .then((res) => {
        if (res.data) {
          setContent((prev) => ({ ...prev, ...res.data }));
        }
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <div style={{ fontFamily: "Arial, sans-serif", lineHeight: "1.6" }}>
      {/* HERO SECTION */}
      <div style={{ background: "linear-gradient(to right, #1e3c72, #2a5298)", color: "#fff", padding: "60px 20px", textAlign: "center" }}>
        <h1 style={{ fontSize: "42px", marginBottom: "10px" }}>About Our Hospital</h1>
        <p style={{ fontSize: "18px" }}>Committed to excellence in healthcare services</p>
      </div>

      {/* CONTENT */}
      <div style={{ padding: "40px 20px", maxWidth: "1000px", margin: "auto" }}>
        <h2 style={{ marginBottom: "15px", color: "#1e3c72" }}>Who We Are</h2>
        <p>{content.about_who_we_are}</p>

        <h2 style={{ margin: "30px 0 15px", color: "#1e3c72" }}>Our Mission</h2>
        <p>{content.about_mission}</p>

        <h2 style={{ margin: "30px 0 15px", color: "#1e3c72" }}>Our Vision</h2>
        <p>{content.about_vision}</p>

        {/* FEATURES */}
        <div style={{ display: "flex", gap: "20px", marginTop: "30px", flexWrap: "wrap" }}>
          <div style={card}>
            <h3> Expert Doctors</h3>
            <p>Highly qualified and experienced professionals</p>
          </div>
          <div style={card}>
            <h3> Easy Management</h3>
            <p>Simple and user-friendly system for all users</p>
          </div>
          <div style={card}>
            <h3> Secure Data</h3>
            <p>Patient data is protected with strong security</p>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      {/* PROFESSIONAL FOOTER */}

<footer
  style={{
    background: "#0d1b2a",
    color: "#fff",
    padding: "60px 8% 20px",
    marginTop: "0",
  }}
>
  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
      gap: "40px",
      marginBottom: "35px",
    }}
  >
    {/* Hospital Info */}
    <div>
      <h2
        style={{
          color: "#4dabff",
          marginBottom: "20px",
          fontSize: "28px",
        }}
      >
        PrimeCare Hospital
      </h2>

      <p
        style={{
          lineHeight: "1.8",
          color: "#d6d6d6",
        }}
      >
        PrimeCare Hospital Management System provides advanced
        healthcare services with experienced doctors, modern
        technology, and patient-centered care. Your health is
        our highest priority.
      </p>
    </div>

    {/* Quick Links */}
    <div>
      <h3
        style={{
          color: "#4dabff",
          marginBottom: "20px",
        }}
      >
        Quick Links
      </h3>

      <ul
        style={{
          listStyle: "none",
          padding: 0,
          lineHeight: "2.3",
        }}
      >
        <li>
          <a
            href="/"
            style={{
              color: "#fff",
              textDecoration: "none",
            }}
          >
            Home
          </a>
        </li>

        <li>
          <a
            href="/about"
            style={{
              color: "#fff",
              textDecoration: "none",
            }}
          >
            About Us
          </a>
        </li>

        <li>
          <a
            href="/doctors"
            style={{
              color: "#fff",
              textDecoration: "none",
            }}
          >
            Doctors
          </a>
        </li>

        <li>
          <a
            href="/contact"
            style={{
              color: "#fff",
              textDecoration: "none",
            }}
          >
            Contact
          </a>
        </li>

        <li>
          <a
            href="/patient-login"
            style={{
              color: "#fff",
              textDecoration: "none",
            }}
          >
            Book Appointment
          </a>
        </li>
      </ul>
    </div>

    {/* Contact Details */}
    <div>
      <h3
        style={{
          color: "#4dabff",
          marginBottom: "20px",
        }}
      >
        Contact Us
      </h3>

      <p style={{ marginBottom: "12px" }}>
        📍 PrimeCare Hospital,<br />
        Colombo Road, Negombo,<br />
        Sri Lanka
      </p>

      <p style={{ marginBottom: "12px" }}>
        📞 +94 31 223 4567
      </p>

      <p style={{ marginBottom: "12px" }}>
        📱 +94 77 123 4567
      </p>

      <p style={{ marginBottom: "12px" }}>
        ✉️ info@primecarehospital.com
      </p>

      <p>
        🕒 Open 24 Hours / 7 Days
      </p>
    </div>

    {/* Emergency */}
    <div>
      <h3
        style={{
          color: "#4dabff",
          marginBottom: "20px",
        }}
      >
        Emergency Services
      </h3>

      <div
        style={{
          background: "#145da0",
          padding: "20px",
          borderRadius: "10px",
        }}
      >
        <h2
          style={{
            margin: 0,
            fontSize: "30px",
            color: "#fff",
          }}
        >
          🚑 1990
        </h2>

        <p
          style={{
            marginTop: "10px",
            lineHeight: "1.7",
          }}
        >
          24/7 Emergency Care with
          experienced medical staff ready
          to serve you anytime.
        </p>
      </div>
    </div>
  </div>

  <hr
    style={{
      border: "1px solid #34495e",
      marginBottom: "20px",
    }}
  />

  <div
    style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
      gap: "10px",
    }}
  >
    <p style={{ margin: 0 }}>
      © 2026 PrimeCare Hospital. All Rights Reserved.
    </p>

    <div
      style={{
        display: "flex",
        gap: "18px",
        fontSize: "22px",
      }}
    >
      <a
        href="#"
        style={{
          color: "#fff",
          textDecoration: "none",
        }}
      >
        🌐
      </a>

      <a
        href="#"
        style={{
          color: "#fff",
          textDecoration: "none",
        }}
      >
        📘
      </a>

      <a
        href="#"
        style={{
          color: "#fff",
          textDecoration: "none",
        }}
      >
        📸
      </a>

      <a
        href="#"
        style={{
          color: "#fff",
          textDecoration: "none",
        }}
      >
        💼
      </a>
    </div>
  </div>
</footer>
    </div>
  );
}

const card = {
  flex: "1",
  minWidth: "250px",
  background: "#f5f5f5",
  padding: "20px",
  borderRadius: "10px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
};