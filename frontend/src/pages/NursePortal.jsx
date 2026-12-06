import { useEffect, useState } from "react";
import axios from "axios";

// Namespace alignment base routes
const API = "http://localhost:5000/api/nurse";
const DOCTOR_VITALS_API = "http://localhost:5000/api/doctor-vitals";

export default function NursePortal() {
  const [activeTab, setActiveTab] = useState("vitals");

  // ================= STATE REGISTRATION =================
  const [vitals, setVitals] = useState([]);
  const [vitalForm, setVitalForm] = useState({ 
    patient_id: "", patient_name: "", blood_pressure: "", heart_rate: "", temperature: "", oxygen_level: "98", doctor_name: "" 
  });
  const [vitalsRequests, setVitalsRequests] = useState([]);
  const [activeVitalsRequest, setActiveVitalsRequest] = useState(null);

  const [wards, setWards] = useState([]);
  const [beds, setBeds] = useState([]); 
  const [unassignedPatients, setUnassignedPatients] = useState([]);
  const [assignmentForm, setAssignmentForm] = useState({ patient_id: "", ward_id: "", bed_id: "" });
  const [wardForm, setWardForm] = useState({ ward_name: "", total_beds: "", occupied_beds: "0" });

  // Treatment Timelines States
  const [schedules, setSchedules] = useState([]);
  const [allPatients, setAllPatients] = useState([]); 
  const [scheduleForm, setScheduleForm] = useState({ patient_name: "", treatment: "", schedule_time: "" });

  // Lifecycle Data Init
  useEffect(() => {
    fetchVitals();
    fetchDoctorVitalsRequests();
  }, []);

  useEffect(() => {
    if (activeTab === "vitals") {
      fetchVitals();
      fetchDoctorVitalsRequests();
    } else if (activeTab === "wards" || activeTab === "beds") {
      fetchWards();
      fetchBeds(); 
      fetchUnassignedPatients();
    } else if (activeTab === "schedules") {
      fetchSchedules();
      fetchAllPatients(); 
    }
  }, [activeTab]);

  // ================= API ACTION HANDLERS =================

  const fetchAllPatients = async () => {
    try {
      const res = await axios.get(`${API}/patients`);
      setAllPatients(res.data);
    } catch (e) { 
      console.error("Error fetching patients list:", e); 
    }
  };

  const fetchVitals = async () => {
    try { 
      const res = await axios.get(`${API}/vitals`); 
      setVitals(res.data); 
    } catch (e) { 
      console.error("Vitals load telemetry failure: ", e); 
    }
  };

  const fetchDoctorVitalsRequests = async () => {
    try {
      const res = await axios.get(`${DOCTOR_VITALS_API}/requests`);
      const pendingRequests = res.data.filter(req => req.status === "Pending");
      setVitalsRequests(pendingRequests);
    } catch (e) {
      console.error("Error fetching doctor vitals requests queue:", e);
    }
  };

  const handleSelectDoctorRequest = (req) => {
    setActiveVitalsRequest(req);
    setVitalForm({
      patient_id: req.patient_id,
      patient_name: req.patient_name,
      doctor_name: req.doctor_name,
      blood_pressure: "",
      heart_rate: "",
      temperature: "",
      oxygen_level: "98"
    });
  };

  const handleVitalSubmit = async (e) => {
    e.preventDefault();
    try {
      const vitalsPayload = {
        patient_id: vitalForm.patient_id || null,
        patient_name: vitalForm.patient_name,
        blood_pressure: vitalForm.blood_pressure,
        pulse: vitalForm.heart_rate, 
        temperature: vitalForm.temperature,
        oxygen_level: vitalForm.oxygen_level
      };

      await axios.post(`${API}/vitals`, vitalsPayload);

      if (activeVitalsRequest) {
        await axios.put(`${DOCTOR_VITALS_API}/status/${activeVitalsRequest.id}`, {
          status: "Completed"
        });
        setActiveVitalsRequest(null);
      }

      alert("Success: Medical vitals saved successfully!");
      setVitalForm({ patient_id: "", patient_name: "", blood_pressure: "", heart_rate: "", temperature: "", oxygen_level: "98", doctor_name: "" });
      fetchVitals();
      fetchDoctorVitalsRequests();
    } catch (e) { 
      alert("Error: Failed logging vitals values. Please try again."); 
      console.error(e);
    }
  };

  const fetchWards = async () => {
    try { 
      const res = await axios.get(`${API}/wards`); 
      setWards(res.data); 
    } catch (e) { 
      console.error("Error loading wards:", e); 
    }
  };

  const fetchBeds = async () => {
    try {
      const res = await axios.get(`${API}/beds`);
      setBeds(res.data);
    } catch (e) {
      console.error("Error loading beds tracking dataset:", e);
    }
  };

  const handleDischarge = async (wardId, patientId) => {
    if (!window.confirm("Confirm discharge this patient and free the bed?")) return;
    try {
      await axios.put(`${API}/wards/discharge`, { ward_id: wardId, patient_id: patientId });
      alert("Patient discharged successfully!");
      fetchWards();
      fetchBeds();
      fetchUnassignedPatients();
    } catch (e) { 
      alert("Discharge failed!"); 
      console.error(e);
    }
  };

  const fetchUnassignedPatients = async () => {
    try {
      const res = await axios.get(`${API}/wards/unassigned-patients`);
      setUnassignedPatients(res.data);
    } catch (e) {
      console.error("Error matching outpatient list queues:", e);
    }
  };

  const handleCreateWardSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ward_name: wardForm.ward_name,
        total_beds: parseInt(wardForm.total_beds, 10),
        occupied_beds: parseInt(wardForm.occupied_beds, 10) || 0
      };
      await axios.post(`${API}/wards`, payload);
      alert("Success: New Ward saved to database successfully!");
      setWardForm({ ward_name: "", total_beds: "", occupied_beds: "0" });
      fetchWards();
      fetchBeds();
    } catch (error) {
      alert(error.response?.data?.message || "Error: Failed to save the new ward.");
      console.error(error);
    }
  };

  const handleAssignPatient = async (e) => {
    e.preventDefault();
    if (!assignmentForm.patient_id || !assignmentForm.ward_id) {
      return alert("Please map options fields correctly.");
    }
    try {
      const res = await axios.post(`${API}/wards/assign`, assignmentForm);
      if (res.status === 200 || res.status === 201 || res.data.success) {
        alert("Success: Patient admitted and ward registry balances updated!");
        setAssignmentForm({ patient_id: "", ward_id: "", bed_id: "" });
        fetchWards();
        fetchBeds();
        fetchUnassignedPatients();
      } else {
        alert("Warning: Request completed but returned unexpected confirmation.");
      }
    } catch (error) {
      alert(error.response?.data?.message || "Error: Failed processing target path parameters.");
      console.error(error);
    }
  };

  const fetchSchedules = async () => {
    try { 
      const res = await axios.get(`${API}/treatments`); 
      setSchedules(res.data); 
    } catch (e) { 
      console.error(e); 
    }
  };

  const handleScheduleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/treatments`, scheduleForm);
      alert("Success: Treatment Added to Schedule!");
      setScheduleForm({ patient_name: "", treatment: "", schedule_time: "" });
      fetchSchedules();
    } catch (e) { 
      alert("Action Failed"); 
    }
  };

  const handleToggleStatus = async (id, currentStatus) => {
    const newStatus = currentStatus === "Pending" ? "Completed" : "Pending";
    try {
      await axios.put(`${API}/treatments/${id}`, { status: newStatus });
      fetchSchedules();
    } catch (e) { 
      console.error(e); 
    }
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "system-ui, sans-serif" }}>
      {/* SIDEBAR NAVIGATION */}
      <div style={{ width: 260, background: "#0f172a", color: "white", padding: 20 }}>
        <h3 style={{ margin: "10px 0 20px" }}>👩‍⚕️ Nurse Management</h3>
        <hr style={{ borderColor: "#334155", marginBottom: "25px" }} />
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <p style={{ cursor: "pointer", padding: "10px", borderRadius: "6px", background: activeTab === "vitals" ? "#1e293b" : "transparent", fontWeight: activeTab === "vitals" ? "bold" : "normal", margin: 0 }} onClick={() => setActiveTab("vitals")}>🩺 Record Vitals</p>
          <p style={{ cursor: "pointer", padding: "10px", borderRadius: "6px", background: (activeTab === "wards" || activeTab === "beds") ? "#1e293b" : "transparent", fontWeight: (activeTab === "wards" || activeTab === "beds") ? "bold" : "normal", margin: 0 }} onClick={() => setActiveTab("wards")}>🏥 Manage Wards & Beds</p>
          <p style={{ cursor: "pointer", padding: "10px", borderRadius: "6px", background: activeTab === "schedules" ? "#1e293b" : "transparent", fontWeight: activeTab === "schedules" ? "bold" : "normal", margin: 0 }} onClick={() => setActiveTab("schedules")}>📅 Treatment Tracker</p>
        </div>
      </div>

      {/* CONTENT SPACE CONTAINER AREA */}
      <div style={{ flex: 1, padding: "25px 35px", background: "#f8fafc" }}>
        
        {/* TAB 1: VITALS ENTRY LOGGING CONTROL */}
        {activeTab === "vitals" && (
          <div>
            <h2 style={{ color: "#1e293b", marginTop: 0 }}>Record Patient Vitals</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "25px", marginBottom: "35px", alignItems: "start" }}>
              
              <form onSubmit={handleVitalSubmit} style={{ background: "white", padding: 25, borderRadius: 8, boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
                {activeVitalsRequest && (
                  <div style={{ padding: "12px", background: "#fef3c7", borderLeft: "4px solid #d97706", marginBottom: "20px", borderRadius: "4px" }}>
                    <strong style={{ color: "#92400e" }}>Assigned Task from Dr. {vitalForm.doctor_name}</strong>
                    <p style={{ fontSize: "13px", margin: "6px 0 0", color: "#b45309" }}>
                      Requested parameters: 
                      {!!activeVitalsRequest.req_blood_pressure && " [Blood Pressure] "}
                      {!!activeVitalsRequest.req_heart_rate && " [Heart Rate] "}
                      {!!activeVitalsRequest.req_temperature && " [Temperature] "}
                    </p>
                  </div>
                )}

                <label style={{ display: "block", marginBottom: "6px", fontWeight: "bold", color: "#334155" }}>Patient Name</label>
                <input type="text" placeholder="Patient Name" required value={vitalForm.patient_name} onChange={(e) => setVitalForm({...vitalForm, patient_name: e.target.value})} style={{ display: "block", width: "100%", marginBottom: 15, padding: 10, boxSizing: "border-box", borderRadius: "4px", border: "1px solid #cbd5e1" }} />
                
                <label style={{ display: "block", marginBottom: "6px", fontWeight: "bold", color: "#334155" }}>
                  Blood Pressure {!!activeVitalsRequest?.req_blood_pressure && <span style={{ color: "#ef4444" }}>*</span>}
                </label>
                <input 
                  type="text" 
                  placeholder="Blood Pressure (e.g. 120/80)" 
                  required={!!activeVitalsRequest?.req_blood_pressure}
                  value={vitalForm.blood_pressure} 
                  onChange={(e) => setVitalForm({...vitalForm, blood_pressure: e.target.value})} 
                  style={{ display: "block", width: "100%", marginBottom: 15, padding: 10, boxSizing: "border-box", borderRadius: "4px", border: activeVitalsRequest?.req_blood_pressure ? "2px solid #d97706" : "1px solid #cbd5e1" }} 
                />
                
                <label style={{ display: "block", marginBottom: "6px", fontWeight: "bold", color: "#334155" }}>
                  Heart Rate (BPM) {!!activeVitalsRequest?.req_heart_rate && <span style={{ color: "#ef4444" }}>*</span>}
                </label>
                <input 
                  type="number" 
                  placeholder="Heart Rate (BPM)" 
                  required={!!activeVitalsRequest?.req_heart_rate}
                  value={vitalForm.heart_rate} 
                  onChange={(e) => setVitalForm({...vitalForm, heart_rate: e.target.value})} 
                  style={{ display: "block", width: "100%", marginBottom: 15, padding: 10, boxSizing: "border-box", borderRadius: "4px", border: activeVitalsRequest?.req_heart_rate ? "2px solid #d97706" : "1px solid #cbd5e1" }} 
                />
                
                <label style={{ display: "block", marginBottom: "6px", fontWeight: "bold", color: "#334155" }}>
                  Temperature (°C) {!!activeVitalsRequest?.req_temperature && <span style={{ color: "#ef4444" }}>*</span>}
                </label>
                <input 
                  type="number" 
                  step="0.1" 
                  placeholder="Temperature (°C)" 
                  required={!!activeVitalsRequest?.req_temperature}
                  value={vitalForm.temperature} 
                  onChange={(e) => setVitalForm({...vitalForm, temperature: e.target.value})} 
                  style={{ display: "block", width: "100%", marginBottom: 25, padding: 10, boxSizing: "border-box", borderRadius: "4px", border: activeVitalsRequest?.req_temperature ? "2px solid #d97706" : "1px solid #cbd5e1" }} 
                />

                <div style={{ display: "flex", gap: "10px" }}>
                  <button type="submit" style={{ padding: "10px 20px", background: "#0284c7", color: "white", border: "none", borderRadius: 4, cursor: "pointer", fontWeight: "bold" }}>
                    Save Medical Vitals
                  </button>
                  {activeVitalsRequest && (
                    <button type="button" onClick={() => { setActiveVitalsRequest(null); setVitalForm({ patient_id: "", patient_name: "", blood_pressure: "", heart_rate: "", temperature: "", oxygen_level: "98", doctor_name: "" }); }} style={{ padding: "10px 15px", background: "#64748b", color: "white", border: "none", borderRadius: 4, cursor: "pointer" }}>
                      Clear Selection
                    </button>
                  )}
                </div>
              </form>

              <div style={{ background: "white", padding: 25, borderRadius: 8, boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
                <h3 style={{ marginTop: 0, color: "#d97706", display: "flex", alignItems: "center", gap: "6px" }}>⚡ Pending Requests From Doctors</h3>
                {vitalsRequests.length === 0 ? (
                  <p style={{ color: "#64748b", fontSize: "14px" }}>No pending vitals requirements assigned by doctors right now.</p>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxHeight: "400px", overflowY: "auto" }}>
                    {vitalsRequests.map((req) => (
                      <div key={req.id} style={{ border: "1px solid #e2e8f0", padding: "14px", borderRadius: "6px", display: "flex", justifyContent: "space-between", alignItems: "center", background: "#fafafa" }}>
                        <div>
                          <strong style={{ color: "#1e293b" }}>{req.patient_name}</strong> 
                          <span style={{ fontSize: "13px", color: "#64748b" }}> (Dr. {req.doctor_name})</span>
                          <div style={{ fontSize: "12px", color: "#d97706", marginTop: "6px", fontWeight: "500" }}>
                            Needs: 
                            {!!req.req_blood_pressure && " [BP]"}
                            {!!req.req_heart_rate && " [HR]"}
                            {!!req.req_temperature && " [Temp]"}
                          </div>
                        </div>
                        <button 
                          onClick={() => handleSelectDoctorRequest(req)} 
                          style={{ background: "#d97706", color: "white", border: "none", padding: "8px 14px", borderRadius: "4px", cursor: "pointer", fontWeight: "500", fontSize: "13px" }}
                        >
                          Fill Vitals
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <h3 style={{ color: "#1e293b", marginBottom: "15px" }}>Recent Logs Table</h3>
            <div style={{ overflowX: "auto", boxShadow: "0 1px 3px rgba(0,0,0,0.05)", borderRadius: "8px" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", background: "white" }}>
                <thead>
                  <tr style={{ background: "#cbd5e1", color: "#334155" }}>
                    <th style={{ padding: 12, textAlign: "left" }}>Patient</th>
                    <th style={{ padding: 12 }}>BP</th>
                    <th style={{ padding: 12 }}>Pulse Rate</th>
                    <th style={{ padding: 12 }}>Temperature</th>
                    <th style={{ padding: 12 }}>Logged Date</th>
                  </tr>
                </thead>
                <tbody>
                  {vitals.map(v => (
                    <tr key={v.id} style={{ borderBottom: "1px solid #e2e8f0", textAlign: "center", color: "#334155" }}>
                      <td style={{ padding: 12, textAlign: "left" }}><b>{v.patient_name}</b></td>
                      <td>{v.blood_pressure || "N/A"}</td>
                      <td>{v.heart_rate || v.pulse ? `${v.heart_rate || v.pulse} bpm` : "N/A"}</td>
                      <td>{v.temperature ? `${v.temperature}°C` : "N/A"}</td>
                      <td>{new Date(v.recorded_at || v.created_at || Date.now()).toLocaleString("en-GB")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: WARD BED MANAGEMENT */}
        {(activeTab === "wards" || activeTab === "beds") && (
          <div>
            <h2 style={{ color: "#1e293b", marginTop: 0 }}>Hospital Ward & Bed Management</h2>
            
            {/* Forms Row Dashboard Layout */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "25px" }}>
              
              {/* Added Form Component: Create New Ward */}
              <div style={{ background: "white", padding: 25, borderRadius: 8, boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
                <h3 style={{ marginTop: 0, marginBottom: "15px" }}>Add New Ward</h3>
                <form onSubmit={handleCreateWardSubmit} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  <div>
                    <label style={{ display: "block", marginBottom: "4px", fontSize: "14px", fontWeight: "600", color: "#475569" }}>Ward Name</label>
                    <input 
                      type="text" 
                      placeholder="e.g. ICU, General Ward A" 
                      required 
                      value={wardForm.ward_name} 
                      onChange={(e) => setWardForm({ ...wardForm, ward_name: e.target.value })} 
                      style={{ width: "100%", padding: "8px", boxSizing: "border-box", borderRadius: "4px", border: "1px solid #cbd5e1" }} 
                    />
                  </div>
                  <div>
                    <label style={{ display: "block", marginBottom: "4px", fontSize: "14px", fontWeight: "600", color: "#475569" }}>Total Beds Capacity</label>
                    <input 
                      type="number" 
                      placeholder="e.g. 10" 
                      required 
                      min="1"
                      value={wardForm.total_beds} 
                      onChange={(e) => setWardForm({ ...wardForm, total_beds: e.target.value })} 
                      style={{ width: "100%", padding: "8px", boxSizing: "border-box", borderRadius: "4px", border: "1px solid #cbd5e1" }} 
                    />
                  </div>
                  <button type="submit" style={{ background: "#0284c7", color: "white", border: "none", padding: "10px", borderRadius: "4px", cursor: "pointer", fontWeight: "bold", marginTop: "5px" }}>
                    Create Ward
                  </button>
                </form>
              </div>

              {/* Existing: Admission Form */}
              <div style={{ background: "white", padding: 25, borderRadius: 8, boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
                <h3 style={{ marginTop: 0, marginBottom: "15px" }}>Admit Patient</h3>
                <form onSubmit={handleAssignPatient} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  <div>
                    <label style={{ display: "block", marginBottom: "4px", fontSize: "14px", fontWeight: "600", color: "#475569" }}>Select Patient</label>
                    <select required value={assignmentForm.patient_id} onChange={(e) => setAssignmentForm({ ...assignmentForm, patient_id: e.target.value })} style={{ width: "100%", padding: "8px", borderRadius: "4px", border: "1px solid #cbd5e1" }}>
                      <option value="">-- Choose Patient --</option>
                      {unassignedPatients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={{ display: "block", marginBottom: "4px", fontSize: "14px", fontWeight: "600", color: "#475569" }}>Assign to Ward Target</label>
                    <select required value={assignmentForm.ward_id} onChange={(e) => setAssignmentForm({ ...assignmentForm, ward_id: e.target.value })} style={{ width: "100%", padding: "8px", borderRadius: "4px", border: "1px solid #cbd5e1" }}>
                      <option value="">-- Choose Ward Section --</option>
                      {wards.map(w => <option key={w.id} value={w.id}>{w.ward_name} ({w.occupied_beds}/{w.total_beds} occupied)</option>)}
                    </select>
                  </div>
                  <button type="submit" style={{ background: "#2563eb", color: "white", border: "none", padding: "10px", borderRadius: "4px", cursor: "pointer", fontWeight: "bold", marginTop: "5px" }}>
                    Admit Patient to Ward
                  </button>
                </form>
              </div>

            </div>

            {/* Bed Grid View linked to Database Beds Data Array */}
            <h3 style={{ color: "#1e293b", marginBottom: "15px" }}>Active Wards Monitoring Overview</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" }}>
              {wards.map(w => {
                const currentWardBeds = beds.filter(b => b.ward_name === w.ward_name || b.ward_id === w.id);

                return (
                  <div key={w.id} style={{ background: "white", padding: "20px", borderRadius: "8px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)", border: "1px solid #e2e8f0" }}>
                    <h3 style={{ margin: "0 0 5px 0", color: "#0f172a" }}>{w.ward_name}</h3>
                    <p style={{ color: "#64748b", margin: "0 0 15px 0", fontSize: "14px" }}>
                      Occupancy: <b>{w.occupied_beds}</b> / {w.total_beds} Beds
                    </p>
                    
                    {/* Visualizing dynamic structural beds array mapping */}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "20px" }}>
                      {currentWardBeds.length > 0 ? (
                        currentWardBeds.map((bed) => (
                          <div key={bed.id} style={{ 
                            width: "45px", height: "45px", 
                            background: bed.status === "Occupied" || bed.patient_id ? "#ef4444" : "#22c55e",
                            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", 
                            color: "white", borderRadius: "6px", fontSize: "11px", fontWeight: "bold"
                          }} title={bed.patient_id ? `Patient ID: ${bed.patient_id}` : "Available Bed"}>
                            <span>🛏️</span>
                            <span>#{bed.bed_number}</span>
                          </div>
                        ))
                      ) : (
                        /* Fallback simulation layout loop if beds mapping query table returns empty */
                        [...Array(parseInt(w.total_beds || 0, 10))].map((_, i) => (
                          <div key={i} style={{ 
                            width: "40px", height: "40px", 
                            background: i < w.occupied_beds ? "#ef4444" : "#22c55e",
                            display: "flex", alignItems: "center", justifyContent: "center", 
                            color: "white", borderRadius: "4px", fontSize: "12px", fontWeight: "bold" 
                          }}>
                            {i + 1}
                          </div>
                        ))
                      )}
                    </div>

                    <div style={{ marginTop: "15px", borderTop: "1px solid #f1f5f9", paddingTop: "10px" }}>
                      <span style={{ fontSize: "13px", fontWeight: "bold", color: "#475569", display: "block", marginBottom: "8px" }}>Admitted Roster:</span>
                      {w.patients && w.patients.length > 0 ? (
                        w.patients.map(p => (
                          <div key={p.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#f8fafc", padding: "8px", marginBottom: "6px", borderRadius: "4px", border: "1px solid #e2e8f0" }}>
                            <span style={{ fontSize: "14px", color: "#334155" }}>👤 {p.name}</span>
                            <button onClick={() => handleDischarge(w.id, p.id)} style={{ color: "#ef4444", border: "none", background: "none", cursor: "pointer", fontWeight: "600", fontSize: "13px" }}>Discharge</button>
                          </div>
                        ))
                      ) : (
                        <p style={{ fontSize: "12px", color: "#94a3b8", margin: 0 }}>No active inpatients in this ward section.</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: TREATMENT SCHEDULING UI */}
        {activeTab === "schedules" && (
          <div>
            <h2 style={{ color: "#1e293b", marginTop: 0 }}>Timeline Treatment Schedules Plan</h2>
            <form onSubmit={handleScheduleSubmit} style={{ background: "white", padding: 25, borderRadius: 8, marginBottom: 25, maxWidth: 500, boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
              <label style={{ display: "block", marginBottom: "6px", fontWeight: "bold", fontSize: "14px", color: "#334155" }}>Select Patient</label>
              <select 
                required 
                value={scheduleForm.patient_name} 
                onChange={(e) => setScheduleForm({...scheduleForm, patient_name: e.target.value})} 
                style={{ display: "block", width: "100%", marginBottom: 12, padding: 10, borderRadius: "4px", border: "1px solid #cbd5e1" }}
              >
                <option value="">-- Choose Roster Patient --</option>
                {allPatients.map(p => (
                  <option key={p.id} value={p.name}>{p.name}</option>
                ))}
              </select>

              <input type="text" placeholder="Treatment / Medicine Prescription Name" required value={scheduleForm.treatment} onChange={(e) => setScheduleForm({...scheduleForm, treatment: e.target.value})} style={{ display: "block", width: "100%", marginBottom: 12, padding: 10, boxSizing: "border-box", borderRadius: "4px", border: "1px solid #cbd5e1" }} />
              <input type="datetime-local" required value={scheduleForm.schedule_time} onChange={(e) => setScheduleForm({...scheduleForm, schedule_time: e.target.value})} style={{ display: "block", width: "100%", marginBottom: 20, padding: 10, boxSizing: "border-box", borderRadius: "4px", border: "1px solid #cbd5e1" }} />
              <button type="submit" style={{ padding: "12px 20px", background: "#4f46e5", color: "white", border: "none", borderRadius: 4, cursor: "pointer", fontWeight: "bold" }}>Schedule Prescription Time</button>
            </form>

            
          </div>
        )}

      </div>
    </div>
  );
}