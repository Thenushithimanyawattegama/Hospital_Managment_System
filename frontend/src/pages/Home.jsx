import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

import img1 from "../assets/img1.jpg";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";

export default function Home() {
  const navigate = useNavigate();

  const images = [img1, img2, img3];

  const [index, setIndex] = useState(0);
  const [title, setTitle] = useState("Hospital Management System");
  const [subtitle, setSubtitle] = useState(
    "Providing Quality Healthcare with Compassion and Excellence."
  );

  useEffect(() => {
    API.get("/cms/content")
      .then((res) => {
        if (res.data) {
          setTitle(res.data.home_title || "Hospital Management System");
          setSubtitle(
            res.data.home_subtitle ||
              "Providing Quality Healthcare with Compassion and Excellence."
          );
        }
      })
      .catch((err) => console.log(err));

    const slider = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(slider);
  }, []);

  return (
    <div style={{ fontFamily: "Segoe UI, sans-serif" }}>
      {/* HERO SECTION */}

      <div
        style={{
          position: "relative",
          width: "100%",
          height: "600px",
          overflow: "hidden",
        }}
      >
        <img
          src={images[index]}
          alt="Hospital"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition: "all .8s ease",
          }}
        />

        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(0,0,0,0.55)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
            textAlign: "center",
            color: "#fff",
            padding: "20px",
          }}
        >
          <h1
            style={{
              fontSize: "55px",
              fontWeight: "700",
              marginBottom: "15px",
            }}
          >
            {title}
          </h1>

          <p
            style={{
              fontSize: "22px",
              maxWidth: "850px",
              lineHeight: "1.8",
            }}
          >
            {subtitle}
          </p>

          <button
            onClick={() => navigate("/doctors")}
            style={{
              marginTop: "35px",
              padding: "14px 35px",
              border: "none",
              borderRadius: "50px",
              background: "#0d6efd",
              color: "#fff",
              fontSize: "18px",
              cursor: "pointer",
              transition: "0.3s",
            }}
            onMouseOver={(e) =>
              (e.target.style.background = "#0b5ed7")
            }
            onMouseOut={(e) =>
              (e.target.style.background = "#0d6efd")
            }
          >
            Book Appointment
          </button>
        </div>
      </div>

      {/* ABOUT */}

      <section
        style={{
          padding: "80px 10%",
          textAlign: "center",
          background: "#f8f9fa",
        }}
      >
        <h2
          style={{
            color: "#0d6efd",
            fontSize: "38px",
            marginBottom: "20px",
          }}
        >
          Welcome to Our Hospital
        </h2>

        <p
          style={{
            fontSize: "18px",
            color: "#555",
            lineHeight: "1.8",
            maxWidth: "900px",
            margin: "auto",
          }}
        >
          Our Hospital Management System streamlines patient care,
          appointments, pharmacy services, laboratory management,
          billing, and medical records through one secure digital platform.
          We are committed to delivering efficient healthcare with
          advanced technology and compassionate medical professionals.
        </p>
      </section>

      {/* STATISTICS */}

      <section
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "30px",
          flexWrap: "wrap",
          padding: "60px 20px",
          background: "#fff",
        }}
      >
        <div style={statCard}>
          <h1 style={number}>50+</h1>
          <p>Expert Doctors</p>
        </div>

        <div style={statCard}>
          <h1 style={number}>10K+</h1>
          <p>Happy Patients</p>
        </div>

        <div style={statCard}>
          <h1 style={number}>24/7</h1>
          <p>Emergency Service</p>
        </div>

        <div style={statCard}>
          <h1 style={number}>15+</h1>
          <p>Departments</p>
        </div>
      </section>

      {/* SERVICES */}

      <section
        style={{
          padding: "80px 10%",
          background: "#eef6ff",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            fontSize: "40px",
            color: "#0d6efd",
            marginBottom: "60px",
          }}
        >
          Our Services
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
            gap: "30px",
          }}
        >
          <div style={card}>
            <div style={icon}>👨‍⚕️</div>
            <h3>Expert Doctors</h3>
            <p>
              Highly experienced specialists providing quality medical care.
            </p>
          </div>

          <div style={card}>
            <div style={icon}>💊</div>
            <h3>Pharmacy</h3>
            <p>
              Fast and secure medicine management with online prescriptions.
            </p>
          </div>

          <div style={card}>
            <div style={icon}>🧪</div>
            <h3>Laboratory</h3>
            <p>
              Modern laboratory services with accurate and reliable reports.
            </p>
          </div>

          <div style={card}>
            <div style={icon}>📅</div>
            <h3>Appointments</h3>
            <p>
              Easily schedule appointments with your preferred doctor online.
            </p>
          </div>

          <div style={card}>
            <div style={icon}>❤️</div>
            <h3>Patient Care</h3>
            <p>
              Personalized healthcare focused on patient comfort and recovery.
            </p>
          </div>

          <div style={card}>
            <div style={icon}>🚑</div>
            <h3>Emergency</h3>
            <p>
              24/7 emergency services with rapid response and expert treatment.
            </p>
          </div>
        </div>
      </section>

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
  background: "#fff",
  padding: "30px",
  borderRadius: "15px",
  textAlign: "center",
  boxShadow: "0 5px 15px rgba(0,0,0,.1)",
};

const icon = {
  fontSize: "50px",
  marginBottom: "15px",
};

const statCard = {
  background: "#0d6efd",
  color: "#fff",
  width: "220px",
  padding: "30px",
  borderRadius: "15px",
  textAlign: "center",
  boxShadow: "0 8px 20px rgba(0,0,0,.15)",
};

const number = {
  fontSize: "42px",
  marginBottom: "10px",
};