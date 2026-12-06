// File Path: src/pages/Doctors.js
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { getUser } from "../utils/auth";

const UPLOAD_URL = "http://localhost:5000/uploads/";

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState("");
  const [view, setView] = useState("grid");
  const [visibleCount, setVisibleCount] = useState(6);

  // Filter States
  const [searchName, setSearchName] = useState("");
  const [searchSpecialty, setSearchSpecialty] = useState("");
  const [searchAddress, setSearchAddress] = useState("");

  const navigate = useNavigate();

  // =========================
  // LOAD DOCTORS
  // =========================
  useEffect(() => {
    loadDoctors();
  }, []);

  const loadDoctors = async () => {
    try {
      const res = await API.get("/admin/approved-doctors");
      setDoctors(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // =========================
  // LOAD SLOTS
  // =========================
  const loadSlots = async (doctorId) => {
    try {
      const res = await API.get(`/slots/doctor-slots/${doctorId}`);
      setSlots(res.data);
      setSelectedDoctor(doctorId);
      setSelectedSlot("");
    } catch (err) {
      console.log(err);
    }
  };

  // =========================
  // BOOK APPOINTMENT
  // =========================
  const bookAppointment = async (doctor) => {
    const user = getUser();
    console.log("LOGIN USER:", user);

    if (!user?.id) {
      navigate("/patient-login", {
        state: { from: "/doctors" }
      });
      return;
    }

    if (!selectedSlot) {
      alert("Please select a slot");
      return;
    }

    const slot = slots.find((s) => s.id === Number(selectedSlot));

    if (!slot) {
      alert("Invalid slot");
      return;
    }

    const bookingData = {
      patient_id: user.id,
      doctor_id: doctor.id,
      doctor_name: doctor.full_name,
      appointment_date: new Date(slot.slot_date).toISOString().split("T")[0],
      appointment_time: slot.slot_time,
      patient_name: user.name || "",
      patient_email: user.email || "",
      patient_phone: user.phone || ""
    };

    console.log("BOOKING DATA:", bookingData);

    try {
      const res = await API.post("/appointments/book", bookingData);
      console.log("BOOK RESPONSE:", res.data);

      alert("Appointment booked successfully ✅");
      navigate("/patient-dashboard", { replace: true });
    } catch (err) {
      console.log("BOOK ERROR:", err.response?.data || err);
      alert(err.response?.data?.message || "Booking failed ❌");
    }
  };

  // =========================
  // FILTERING LOGIC (Fixed)
  // =========================
  const filteredDoctors = doctors.map(doc => {
    // Normalize data structure fallback
    return {
      ...doc,
      // Fallback combined text fields for better searching
      searchableSpecialty: `${doc.specialty || ""} ${doc.specialization || ""} ${doc.education || ""}`.toLowerCase()
    };
  }).filter((doc) => {
    const matchesName = doc.full_name?.toLowerCase().includes(searchName.toLowerCase());
    const matchesSpecialty = doc.searchableSpecialty.includes(searchSpecialty.toLowerCase());
    const matchesAddress = (doc.address || "").toLowerCase().includes(searchAddress.toLowerCase());

    return matchesName && matchesSpecialty && matchesAddress;
  });

  const visibleDoctors = filteredDoctors.slice(0, visibleCount);

  return (
    <div style={{ padding: "20px", background: "#f8fafc", minHeight: "100vh" }}>
      <h2 style={{ color: "#1e293b", marginBottom: "20px" }}>Find Doctors & Book Appointments</h2>

      {/* SEARCH & FILTER CONTROLS */}
      <div 
        style={{ 
          background: "#ffffff", 
          padding: "20px", 
          borderRadius: "12px", 
          boxShadow: "0 2px 8px rgba(0,0,0,0.05)", 
          marginBottom: "20px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "15px"
        }}
      >
        <input
          type="text"
          placeholder="Search by Doctor Name..."
          value={searchName}
          onChange={(e) => setSearchName(e.target.value)}
          style={{ padding: "10px", borderRadius: "6px", border: "1px solid #cbd5e1", outline: "none" }}
        />
        <input
          type="text"
          placeholder="Search by Specialty/Specialization..."
          value={searchSpecialty}
          onChange={(e) => setSearchSpecialty(e.target.value)}
          style={{ padding: "10px", borderRadius: "6px", border: "1px solid #cbd5e1", outline: "none" }}
        />
       
      </div>

      {/* VIEW TOGGLE */}
      <div style={{ marginBottom: "20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <button onClick={() => setView("grid")} style={{ padding: "8px 16px", marginRight: "10px", cursor: "pointer", background: view === "grid" ? "#2563eb" : "#e2e8f0", color: view === "grid" ? "#fff" : "#334155", border: "none", borderRadius: "6px" }}>
            Grid View
          </button>
          <button onClick={() => setView("list")} style={{ padding: "8px 16px", cursor: "pointer", background: view === "list" ? "#2563eb" : "#e2e8f0", color: view === "list" ? "#fff" : "#334155", border: "none", borderRadius: "6px" }}>
            List View
          </button>
        </div>
        <span style={{ color: "#64748b", fontSize: "14px" }}>Showing {visibleDoctors.length} of {filteredDoctors.length} doctors</span>
      </div>

      {/* DOCTORS GRID / LIST */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: view === "grid" ? "repeat(auto-fit,minmax(320px,1fr))" : "1fr",
          gap: "20px"
        }}
      >
        {visibleDoctors.length === 0 ? (
          <p style={{ gridColumn: "1 / -1", textAlign: "center", color: "#64748b", padding: "40px" }}>No doctors found matching your criteria.</p>
        ) : (
          visibleDoctors.map((doc) => (
            <div
              key={doc.id}
              style={{
                background: "#fff",
                padding: "20px",
                borderRadius: "12px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between"
              }}
            >
              <div>
                <div style={{ display: "flex", gap: "15px", alignItems: "flex-start" }}>
                  <img
                    src={doc.image ? `${UPLOAD_URL}${doc.image}` : "https://via.placeholder.com/100?text=Doctor"}
                    alt={doc.full_name || "doctor"}
                    onError={(e) => {
                      e.target.onerror = null; 
                      e.target.src = "https://via.placeholder.com/100?text=Doctor";
                    }}
                    style={{ width: "90px", height: "90px", borderRadius: "50%", objectFit: "cover", background: "#e2e8f0", flexShrink: 0 }}
                  />
                  <div style={{ width: "100%" }}>
                    <h3 style={{ margin: "0 0 5px 0", color: "#1e293b" }}>{doc.full_name}</h3>
                    
                    {/* Specialty Badge */}
                    {(doc.specialty || doc.specialization) && (
                      <span style={{ display: "inline-block", background: "#eff6ff", color: "#2563eb", padding: "2px 8px", borderRadius: "4px", fontSize: "12px", fontWeight: "600", marginBottom: "6px" }}>
                        {doc.specialty || doc.specialization}
                      </span>
                    )}

                    <p style={{ margin: "4px 0", color: "#64748b", fontSize: "15px", fontWeight: "500" }}>
                      🩺 {doc.education || "N/A"}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <button
                  onClick={() => loadSlots(doc.id)}
                  style={{
                    width: "100%",
                    marginTop: "15px",
                    padding: "10px",
                    background: "#2563eb",
                    color: "white",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer",
                    fontWeight: "500"
                  }}
                >
                  View Available Slots
                </button>

                {selectedDoctor === doc.id && (
                  <div style={{ marginTop: "15px", background: "#f8fafc", padding: "12px", borderRadius: "8px", border: "1px solid #e2e8f0" }}>
                    {slots.length === 0 ? (
                      <p style={{ color: "#dc2626", textAlign: "center", margin: "5px 0", fontSize: "14px" }}>No available slots</p>
                    ) : (
                      <>
                        <select
                          value={selectedSlot}
                          onChange={(e) => setSelectedSlot(e.target.value)}
                          style={{ width: "100%", padding: "10px", marginBottom: "10px", borderRadius: "6px", border: "1px solid #cbd5e1", background: "#fff" }}
                        >
                          <option value="">Select Available Slot</option>
                          {slots.map((slot) => (
                            <option key={slot.id} value={slot.id}>
                              {new Date(slot.slot_date).toISOString().split("T")[0]} - {slot.slot_time}
                            </option>
                          ))}
                        </select>

                        <button
                          onClick={() => bookAppointment(doc)}
                          style={{
                            width: "100%",
                            padding: "10px",
                            background: "#16a34a",
                            color: "white",
                            border: "none",
                            borderRadius: "6px",
                            cursor: "pointer",
                            fontWeight: "500"
                          }}
                        >
                          Confirm Booking
                        </button>
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* LOAD MORE BUTTON */}
      {visibleCount < filteredDoctors.length && (
        <div style={{ textAlign: "center", marginTop: "30px" }}>
          <button 
            onClick={() => setVisibleCount(visibleCount + 6)} 
            style={{ padding: "10px 24px", cursor: "pointer", background: "#334155", color: "#fff", border: "none", borderRadius: "6px", fontWeight: "500" }}
          >
            Load More
          </button>
        </div>
      )}
    </div>
  );
}