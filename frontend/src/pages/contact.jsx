import React, { useEffect, useState } from "react";
import API from "../services/api";

export default function Contact() {
  const [isOpen, setIsOpen] = useState(true); // Always Open (24 Hours)
  const [currentTime, setCurrentTime] = useState("");
  const [contactForm, setContactForm] = useState({ name: "", email: "", phone: "", message: "" });

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const options = {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      };
      setCurrentTime(now.toLocaleTimeString("en-US", options));
    };

    updateClock();
    const timer = setInterval(updateClock, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/contact", contactForm);
      alert("Message sent successfully!");
      setContactForm({ name: "", email: "", phone: "", message: "" });
    } catch (error) {
      alert("Failed to send message.");
    }
  };

  return (
    <div style={{ background: "#f5f7fb" }}>
      {/* Hero */}
      <div
        style={{
          background: "#0d6efd",
          color: "#fff",
          textAlign: "center",
          padding: "70px 20px",
        }}
      >
        <h1 style={{ fontSize: "48px" }}>Contact Us</h1>
        <p style={{ fontSize: "20px", marginTop: "10px" }}>
          We are always ready to help you.
        </p>
      </div>

      <div
        style={{
          maxWidth: "1200px",
          margin: "50px auto",
          padding: "20px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(350px,1fr))",
          gap: "40px",
        }}
      >
        {/* Contact Details */}
        <div
          style={{
            background: "#fff",
            padding: "30px",
            borderRadius: "12px",
            boxShadow: "0 5px 15px rgba(0,0,0,.1)",
          }}
        >
          <h2 style={{ color: "#0d6efd" }}>Hospital Information</h2>
          <br />
          <p>
            <strong>📍 Address</strong>
            <br />
            PrimeCare Hospital
            <br />
            Colombo Road,
            <br />
            Negombo,
            <br />
            Sri Lanka
          </p>
          <br />
          <p>
            <strong>📞 Phone</strong>
            <br />
            +94 31 223 4567
          </p>
          <br />
          <p>
            <strong>📱 Mobile</strong>
            <br />
            +94 77 123 4567
          </p>
          <br />
          <p>
            <strong>✉ Email</strong>
            <br />
            info@primecarehospital.com
          </p>
          <br />
          <p>
            <strong>🚑 Emergency</strong>
            <br />
            1990
          </p>
          <br />
          <div
            style={{
              padding: "15px",
              borderRadius: "10px",
              background: "#d1fae5",
              textAlign: "center",
            }}
          >
            <h3>
              Hospital Status :
              <span
                style={{
                  color: "green",
                }}
              >
                {" "}
                OPEN (24/7)
              </span>
            </h3>
            <p>Current Time : {currentTime}</p>
          </div>
        </div>

        {/* Contact Form */}
        <div
          style={{
            background: "#fff",
            padding: "30px",
            borderRadius: "12px",
            boxShadow: "0 5px 15px rgba(0,0,0,.1)",
          }}
        >
          <h2 style={{ color: "#0d6efd" }}>Send Message</h2>
          <br />
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Your Name"
              style={input}
              value={contactForm.name}
              onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
              required
            />
            <input
              type="email"
              placeholder="Email Address"
              style={input}
              value={contactForm.email}
              onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="Phone Number"
              style={input}
              value={contactForm.phone}
              onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
            />
            <textarea
              rows="6"
              placeholder="Your Message"
              style={textarea}
              value={contactForm.message}
              onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
              required
            />
            <button type="submit" style={button}>Send Message</button>
          </form>
        </div>
      </div>

      {/* Working Hours */}
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto 50px",
          background: "#fff",
          padding: "30px",
          borderRadius: "12px",
          boxShadow: "0 5px 15px rgba(0,0,0,.1)",
        }}
      >
        <h2
          style={{
            color: "#0d6efd",
            textAlign: "center",
            marginBottom: "25px",
          }}
        >
          Opening Hours
        </h2>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
          }}
        >
          <tbody>
            <tr>
              <td style={td}>Monday - Sunday</td>
              <td style={td}>Open 24 Hours (24/7)</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Google Map */}
      <div
        style={{
          width: "100%",
          height: "450px",
          marginBottom: "40px",
        }}
      >
        <iframe
          title="Hospital Location"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
          src="https://www.google.com/maps?q=Negombo,Sri+Lanka&output=embed"
        ></iframe>
      </div>
    </div>
  );
}

const input = {
  width: "100%",
  padding: "14px",
  marginBottom: "15px",
  border: "1px solid #ccc",
  borderRadius: "8px",
  fontSize: "16px",
};

const textarea = {
  width: "100%",
  padding: "14px",
  border: "1px solid #ccc",
  borderRadius: "8px",
  fontSize: "16px",
  marginBottom: "20px",
};

const button = {
  width: "100%",
  background: "#0d6efd",
  color: "#fff",
  padding: "15px",
  border: "none",
  borderRadius: "8px",
  fontSize: "17px",
  cursor: "pointer",
};

const td = {
  padding: "15px",
  borderBottom: "1px solid #ddd",
  fontSize: "17px",
  textAlign: "center",
};