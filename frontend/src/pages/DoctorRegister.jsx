import { useState } from "react";
import API from "../services/api";
import { Link, useNavigate } from "react-router-dom";
import "./DoctorRegister.css"; // Import the styles below

export default function DoctorRegister() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    user_id: "",
    full_name: "",
    email: "",
    password: "",
    mobile_number: "",
    address: "",
    education: "",
    experience: ""
  });

  const [image, setImage] = useState(null);
  const [cv, setCv] = useState(null);
  const [msg, setMsg] = useState("");
  const [isError, setIsError] = useState(false);

  /* ---------------- HANDLE NORMAL INPUT ---------------- */
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  /* ---------------- USER ID (ONLY NUMBERS - MAX 12) ---------------- */
  const handleUserIdChange = (e) => {
    const value = e.target.value.replace(/\D/g, "");
    if (value.length <= 12) {
      setForm({ ...form, user_id: value });
    }
  };

  /* ---------------- EXPERIENCE (ONLY NUMBERS - MAX 2) ---------------- */
  const handleExperienceChange = (e) => {
    const value = e.target.value.replace(/\D/g, "");
    if (value.length <= 2) {
      setForm({ ...form, experience: value });
    }
  };

  /* ---------------- SUBMIT ---------------- */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsError(false);

    if (form.user_id.length !== 12) {
      setMsg("National ID must be exactly 12 digits.");
      setIsError(true);
      return;
    }

    if (!form.experience || parseInt(form.experience) < 0) {
      setMsg("Enter valid experience years.");
      setIsError(true);
      return;
    }

    const data = new FormData();
    Object.keys(form).forEach((key) => {
      data.append(key, form[key]);
    });

    if (image) data.append("image", image);
    if (cv) data.append("cv", cv);

    try {
      const res = await API.post("/doctors/register", data, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      setMsg(res.data.message);
      
      if(res.data.success) {
        setTimeout(() => navigate("/doctor-login"), 2000);
      }

      setForm({
        user_id: "",
        full_name: "",
        email: "",
        password: "",
        mobile_number: "",
        address: "",
        education: "",
        experience: ""
      });
      setImage(null);
      setCv(null);

    } catch (err) {
      console.log("ERROR:", err);
      setMsg(err.response?.data?.message || "Registration failed. Please try again.");
      setIsError(true);
    }
  };

  return (
    <div className="doc-register-container">
      <div className="doc-register-card">
        <div className="doc-register-header">
          <h2>Doctor Registration</h2>
          <p>Join our medical network. Fill in your professional credentials to begin.</p>
        </div>

        {msg && (
          <div className={`status-banner ${isError ? "banner-error" : "banner-success"}`}>
            {msg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="doc-register-form">
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="user_id">National ID (12 Digits)</label>
              <input
                id="user_id"
                name="user_id"
                placeholder="000000000000"
                value={form.user_id}
                onChange={handleUserIdChange}
                maxLength={12}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="full_name">Full Name</label>
              <input
                id="full_name"
                name="full_name"
                type="text"
                placeholder="Dr. Jane Doe"
                value={form.full_name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="jane.doe@hospital.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                name="password"
                placeholder="••••••••"
                value={form.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="mobile_number">Mobile Number</label>
              <input
                id="mobile_number"
                name="mobile_number"
                type="tel"
                placeholder="+1 (555) 000-0000"
                value={form.mobile_number}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="experience">Years of Experience</label>
              <input
                id="experience"
                name="experience"
                placeholder="e.g. 5"
                value={form.experience}
                onChange={handleExperienceChange}
                maxLength={2}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="education">Specialties / Medical Education</label>
            <input
              id="education"
              name="education"
              placeholder="Cardiology, MD - Johns Hopkins University"
              value={form.education}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="address">Clinic / Hospital Address</label>
            <input
              id="address"
              name="address"
              placeholder="123 Medical Plaza, Suite 400"
              value={form.address}
              onChange={handleChange}
              required
            />
          </div>

          <div className="file-section-grid">
            <div className="form-group">
              <label htmlFor="image">Profile Photo</label>
              <input
                id="image"
                type="file"
                accept="image/*"
                onChange={(e) => setImage(e.target.files[0])}
                className="file-input"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="cv">Curriculum Vitae (CV)</label>
              <input
                id="cv"
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={(e) => setCv(e.target.files[0])}
                className="file-input"
                required
              />
            </div>
          </div>

          <button type="submit" className="btn-submit-doc">
            Submit Registration
          </button>
        </form>

        <div className="doc-register-footer">
          <p>
            Already have an account? <Link to="/doctor-login">Login Here</Link>
          </p>
        </div>
      </div>
    </div>
  );
}