import { useEffect, useState } from "react";
import axios from "axios";
import jsPDF from "jspdf";
import "jspdf-autotable"; 
import * as XLSX from "xlsx";
import "./DoctorDashboard.css";

const API = "http://localhost:5000/api";

export default function DoctorDashboard() {
  const doctor = JSON.parse(localStorage.getItem("doctor"));
  const doctorName = doctor?.full_name || "Unknown Doctor";
  const doctorId = doctor?.id || doctor?._id || "";

  const [appointments, setAppointments] = useState([]);
  const [reports, setReports] = useState([]);
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState("");
  const [selectedTest, setSelectedTest] = useState(""); 
  const [vitals, setVitals] = useState([]);
  const [labRequests, setLabRequests] = useState([]);

  const [reqBP, setReqBP] = useState(false);
  const [reqHR, setReqHR] = useState(false);
  const [reqTemp, setReqTemp] = useState(false);

  const [stats, setStats] = useState({
    total: 0, pending: 0, approved: 0, completed: 0, cancelled: 0
  });

  const [activeTab, setActiveTab] = useState("dashboard");

  useEffect(() => {
    fetchAppointments();
    fetchReports();
    fetchPatients();
    fetchLabRequests();
  }, []);

  const fetchAppointments = async () => {
    try {
      const res = await axios.get(`${API}/doctors/appointments/${doctorName}`);
      setAppointments(res.data);
      calculateStats(res.data);
    } catch (error) {
      console.log("Appointment Error:", error.response?.data || error);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await axios.put(`${API}/doctors/appointments/status/${id}`, { status });
      alert("Appoinment " + status);
      fetchAppointments();
    } catch (error) {
      console.log("Update Error:", error);
      alert("Update Failed");
    }
  };

  const fetchReports = async () => {
    try {
      const res = await axios.get(`${API}/doctors/reports/${encodeURIComponent(doctorName)}`);
      setReports(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error("Error loading reports:", error);
    }
  };

  const fetchPatients = async () => {
    try {
      const res = await axios.get(`${API}/doctor-vitals/patients`);
      setPatients(res.data);
    } catch (error) { 
      console.log("Patient list error:", error); 
    }
  };

  const fetchVitals = async (id) => {
    try {
      const res = await axios.get(`${API}/doctor-vitals/vitals/${id}`);
      setVitals(res.data);
    } catch (error) { 
      console.log("Vitals error:", error); 
    }
  };

  const fetchLabRequests = async () => {
    try {
      const res = await axios.get(`${API}/doctor-vitals/lab-requests/${encodeURIComponent(doctorName)}`);
      setLabRequests(res.data || []);
    } catch (error) {
      console.log("Lab Requests fetch error:", error);
    }
  };

  const handlePatientChange = (id) => {
    setSelectedPatient(id);
    if (id) {
      fetchVitals(id);
    } else {
      setVitals([]);
    }
  };

  const handleLabRequestSubmit = async (e) => {
    e.preventDefault();
    if (!selectedPatient || !selectedTest) {
      alert("Please select a patient and a test!");
      return;
    }
    const currentPatient = patients.find(p => String(p.id) === String(selectedPatient));
    try {
      const requestData = {
        patient_id: selectedPatient,
        patient_name: currentPatient ? currentPatient.name : "N/A",
        doctor_name: doctorName,
        test_name: selectedTest,
        status: "Pending"
      };
      await axios.post(`${API}/doctor-vitals/requests`, requestData);
      alert("🔬 Lab Request sent to Lab Dashboard!");
      setSelectedTest(""); 
      fetchLabRequests();  
    } catch (error) {
      console.error("Lab Request Error details:", error.response?.data || error);
      alert("Lab Request failed: " + (error.response?.data?.message || "Check Backend Console"));
    }
  };

  const handleVitalsRequestSubmit = async (e) => {
    e.preventDefault();
    if (!selectedPatient) {
      alert("Please select a patient first!");
      return;
    }
    if (!reqBP && !reqHR && !reqTemp) {
      alert("Please select at least one vital parameter to request!");
      return;
    }

    const currentPatient = patients.find(p => String(p.id) === String(selectedPatient));

    try {
      const vitalsRequestData = {
        patient_id: selectedPatient,
        patient_name: currentPatient ? currentPatient.name : "Unknown Patient",
        doctor_name: doctorName,
        req_blood_pressure: reqBP ? 1 : 0,
        req_heart_rate: reqHR ? 1 : 0,
        req_temperature: reqTemp ? 1 : 0,
        status: "Pending"
      };

      await axios.post(`${API}/doctor-vitals/vitals-request`, vitalsRequestData);
      alert("🩺 Vitals request successfully sent to the Nurse Dashboard!");
      
      setReqBP(false);
      setReqHR(false);
      setReqTemp(false);
    } catch (error) {
      console.error("Vitals request error:", error);
      alert("Failed to submit vitals request.");
    }
  };

  const calculateStats = (data) => {
    setStats({
      total: data.length,
      pending: data.filter(a => a.status?.toLowerCase() === "completed").length,
      approved: data.filter(a => a.status?.toLowerCase() === "completed").length,
      completed: data.filter(a => a.status?.toLowerCase() === "completed").length,
      cancelled: data.filter(a => a.status?.toLowerCase() === "completed").length
    });
  };

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.text(`Appointment Report - ${doctorName}`, 14, 15);
    const tableColumn = ["Patient", "Date", "Time", "Status"];
    const tableRows = appointments.map(a => [a.patient_name, a.appointment_date, a.appointment_time, a.status]);
    doc.autoTable({ head: [tableColumn], body: tableRows, startY: 20 });
    doc.save("Appointment_Report.pdf");
  };

  const downloadExcel = () => {
    const formattedData = appointments.map(a => ({
      Patient: a.patient_name || a.patient_id,
      Date: a.appointment_date,
      Time: a.appointment_time,
      Status: a.status
    }));
    
    const worksheet = XLSX.utils.json_to_sheet(formattedData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Appointments");
    XLSX.writeFile(workbook, "Appointment_Report.xlsx");
  };

  return (
    <div className="doctor-layout">
      {/* SIDEBAR */}
      <div className="sidebar">
        <h3>🏥 MediCare</h3>
        <p className="doctor">Dr. {doctorName}</p>
        <button className={activeTab === "dashboard" ? "active" : ""} onClick={() => setActiveTab("dashboard")}>📊 Dashboard</button>
        <button className={activeTab === "appointments" ? "active" : ""} onClick={() => setActiveTab("appointments")}>📅 Appointments</button>
        <button className={activeTab === "reports-view" ? "active" : ""} onClick={() => setActiveTab("reports-view")}>📈 Appointment Reports</button>
        <button className={activeTab === "vitals" ? "active" : ""} onClick={() => setActiveTab("vitals")}>📋 Patient Vitals & Lab Form</button>
        <button className={activeTab === "reports" ? "active" : ""} onClick={() => setActiveTab("reports")}>📄 Uploaded Files</button>
        <button className={activeTab === "lab-requests" ? "active" : ""} onClick={() => setActiveTab("lab-requests")}>🔬 Lab Requests History</button>
      </div>

      {/* MAIN CONTAINER */}
      <div className="main">
        <div className="header"><h2>Doctor Panel</h2></div>

        {/* DASHBOARD TAB */}
        {activeTab === "dashboard" && (
          <div className="stats">
            <div className="box">Total<h2>{stats.total}</h2></div>
            <div className="box warn">Pending<h2>{stats.pending}</h2></div>
            <div className="box blue">Approved<h2>{stats.approved}</h2></div>
            <div className="box green">Completed<h2>{stats.completed}</h2></div>
            <div className="box red">Cancelled<h2>{stats.cancelled}</h2></div>
          </div>
        )}

        {/* APPOINTMENT REPORTS TAB */}
        {activeTab === "reports-view" && (
          <div className="card">
            <h3>📊 Appointment Analytical Reports</h3>
            <p style={{ color: "#666", marginBottom: "20px" }}>
              Shown below is the live progress report of current appointments.
            </p>
            
            {stats.total === 0 ? (
              <div style={{ padding: "20px", background: "#fff3cd", color: "#856404", borderRadius: "8px" }}>
                ⚠️ There are currently no appointments available to generate reports.
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "20px", marginTop: "20px" }}>
                <div style={{ marginBottom: "20px" }}>
                  <button onClick={downloadPDF} className="btn btn-danger" style={{ marginRight: "10px" }}>📥 Download PDF</button>
                  <button onClick={downloadExcel} className="btn btn-success">📊 Download Excel</button>
                </div>

                {/* Approved Progress */}
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                    <strong>✅ Approved ({(stats.approved / stats.total * 100).toFixed(1)}%)</strong>
                    <span style={{ fontWeight: "bold", color: "#007bff" }}>{stats.approved} / {stats.total}</span>
                  </div>
                  <div style={{ width: "100%", background: "#e0e0e0", borderRadius: "10px", height: "18px" }}>
                    <div style={{ width: `${(stats.approved / stats.total * 100)}%`, background: "#007bff", height: "100%", borderRadius: "10px", transition: "width 0.5s ease-in-out" }}></div>
                  </div>
                </div>

                {/* Pending Progress */}
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                    <strong>⏳ Pending ({(stats.pending / stats.total * 100).toFixed(1)}%)</strong>
                    <span style={{ fontWeight: "bold", color: "#ff9800" }}>{stats.pending} / {stats.total}</span>
                  </div>
                  <div style={{ width: "100%", background: "#e0e0e0", borderRadius: "10px", height: "18px" }}>
                    <div style={{ width: `${(stats.pending / stats.total * 100)}%`, background: "#ff9800", height: "100%", borderRadius: "10px", transition: "width 0.5s ease-in-out" }}></div>
                  </div>
                </div>

                {/* Completed Progress */}
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                    <strong>🏥 Completed ({(stats.completed / stats.total * 100).toFixed(1)}%)</strong>
                    <span style={{ fontWeight: "bold", color: "#4caf50" }}>{stats.completed} / {stats.total}</span>
                  </div>
                  <div style={{ width: "100%", background: "#e0e0e0", borderRadius: "10px", height: "18px" }}>
                    <div style={{ width: `${(stats.completed / stats.total * 100)}%`, background: "#4caf50", height: "100%", borderRadius: "10px", transition: "width 0.5s ease-in-out" }}></div>
                  </div>
                </div>

                {/* Cancelled Progress */}
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                    <strong>❌ Cancelled ({(stats.cancelled / stats.total * 100).toFixed(1)}%)</strong>
                    <span style={{ fontWeight: "bold", color: "#f44336" }}>{stats.cancelled} / {stats.total}</span>
                  </div>
                  <div style={{ width: "100%", background: "#e0e0e0", borderRadius: "10px", height: "18px" }}>
                    <div style={{ width: `${(stats.cancelled / stats.total * 100)}%`, background: "#f44336", height: "100%", borderRadius: "10px", transition: "width 0.5s ease-in-out" }}></div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* REPORTS TAB */}
        {activeTab === "reports" && (
          <div className="card">
            <h3>Patient Uploaded Reports</h3>
            <table>
              <thead>
                <tr><th>Patient Details</th><th>File Document</th><th>Date Uploaded</th></tr>
              </thead>
              <tbody>
                {reports.length === 0 ? (
                  <tr><td colSpan="3">No Patient Reports Found</td></tr>
                ) : (
                  reports.map((r) => {
                    const matchedPatient = patients.find(p => String(p.id) === String(r.patient_id));
                    const displayName = r.patient_name || matchedPatient?.name || "Unknown Patient";
                    return (
                      <tr key={r.id}>
                        <td><strong>{displayName}</strong> <span style={{ color: "#757575", fontSize: "12px" }}>(ID: {r.patient_id})</span></td>
                        <td><a href={`http://localhost:5000/uploads/${r.file_name}`} target="_blank" rel="noreferrer">View Report</a></td>
                        <td>{r.created_at ? new Date(r.created_at).toLocaleDateString() : "N/A"}</td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* APPOINTMENTS TAB */}
        {activeTab === "appointments" && (
          <div className="card">
            <h3>Appointments</h3>
            <table>
              <thead>
                <tr><th>Patient</th><th>Date</th><th>Time</th><th>Status</th><th>Action</th></tr>
              </thead>
              <tbody>
                {appointments.length === 0 ? (
                  <tr><td colSpan="5">No Appointments Found</td></tr>
                ) : (
                  appointments.map((a) => (
                    <tr key={a.id}>
                      <td>{a.patient_name || a.patient_id}</td>
                      <td>{a.appointment_date}</td>
                      <td>{a.appointment_time}</td>
                      <td>{a.status}</td>
                      <td>
                        <button className="btn btn-success" onClick={() => updateStatus(a.id, "Approved")}>Approve</button>
                        <button className="btn btn-primary" style={{ marginLeft: "5px" }} onClick={() => updateStatus(a.id, "Completed")}>Complete</button>
                        <button className="btn btn-danger" style={{ marginLeft: "5px" }} onClick={() => updateStatus(a.id, "Cancelled")}>Cancel</button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* LAB REQUESTS HISTORY */}
        {activeTab === "lab-requests" && (
          <div className="card">
            <h3>🔬 Laboratory Requests & Test Results</h3>
            <table>
              <thead>
                <tr><th>ID</th><th>Patient Details</th><th>Requested Test</th><th>Status</th><th>Timestamp</th><th>Findings</th></tr>
              </thead>
              <tbody>
                {labRequests.length === 0 ? (
                  <tr><td colSpan="6">No Lab Requests found.</td></tr>
                ) : (
                  labRequests.map((lr) => (
                    <tr key={lr.id}>
                      <td>#{lr.id}</td>
                      <td><strong>{lr.patient_name || "N/A"}</strong> (ID: {lr.patient_id})</td>
                      <td><span style={{ background: "#e8f0fe", padding: "4px 8px", borderRadius: "4px" }}>{lr.test_name}</span></td>
                      <td><span style={{ padding: "3px 8px", borderRadius: "12px", background: lr.status?.toLowerCase() === "completed" ? "#e6f4ea" : "#fef7e0", color: lr.status?.toLowerCase() === "completed" ? "#137333" : "#b06000" }}>{lr.status}</span></td>
                      <td>{lr.created_at ? new Date(lr.created_at).toLocaleString() : "N/A"}</td>
                      <td>{lr.result || "⏳ Processing Findings..."}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* VITALS & LAB REQUEST FORM TAB */}
        {activeTab === "vitals" && (
          <div className="card vitals-container">
            <div className="vitals-header">
              <h3>📋 Patient Actions Hub</h3>
              <div className="patient-selector">
                <label htmlFor="patient-select">Select Patient: </label>
                <select id="patient-select" value={selectedPatient} onChange={(e) => handlePatientChange(e.target.value)} className="form-select">
                  <option value="">-- Choose a Patient --</option>
                  {patients.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
                </select>
              </div>
            </div>

            {selectedPatient && (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginTop: "20px", marginBottom: "30px" }}>
                
                {/* Section A: Issue Lab Test Request */}
                <div style={{ padding: "20px", background: "#f0f4f8", borderRadius: "8px", borderLeft: "5px solid #007bff" }}>
                  <h4 style={{ color: "#007bff", marginBottom: "15px" }}>🔬 Issue New Laboratory Test</h4>
                  <form onSubmit={handleLabRequestSubmit}>
                    <label style={{ fontWeight: "bold", marginBottom: "5px", display: "block" }}>Select Prescribed Test:</label>
                    <select value={selectedTest} onChange={(e) => setSelectedTest(e.target.value)} className="form-select" required style={{ width: "100%", marginBottom: "15px" }}>
                      <option value="">-- Choose Test --</option>
                      <option value="Full Blood Count (FBC)">Full Blood Count (FBC)</option>
                      <option value="Fasting Blood Sugar (FBS)">Fasting Blood Sugar (FBS)</option>
                      <option value="Lipid Profile">Lipid Profile</option>
                      <option value="Serum Creatinine">Serum Creatinine</option>
                      <option value="Liver Function Test (LFT)">Liver Function Test (LFT)</option>
                    </select>
                    <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>Send to Lab Dashboard</button>
                  </form>
                </div>

                {/* Section B: Dynamic Request Vitals Form */}
                <div style={{ padding: "20px", background: "#fff7ed", borderRadius: "8px", borderLeft: "5px solid #ea580c" }}>
                  <h4 style={{ color: "#ea580c", marginBottom: "15px" }}>🩺 Order Nurse Vitals Check</h4>
                  <form onSubmit={handleVitalsRequestSubmit}>
                    <label style={{ fontWeight: "bold", marginBottom: "10px", display: "block" }}>Select Parameters Needed:</label>
                    
                    <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "20px" }}>
                      <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
                        <input type="checkbox" checked={reqBP} onChange={(e) => setReqBP(e.target.checked)} /> 
                        Blood Pressure
                      </label>
                      <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
                        <input type="checkbox" checked={reqHR} onChange={(e) => setReqHR(e.target.checked)} /> 
                        Heart Rate (BPM)
                      </label>
                      <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
                        <input type="checkbox" checked={reqTemp} onChange={(e) => setReqTemp(e.target.checked)} /> 
                        Temperature (°C)
                      </label>
                    </div>

                    <button type="submit" className="btn" style={{ width: "100%", background: "#ea580c", color: "white", border: "none", borderRadius: "4px", height: "38px", cursor: "pointer", fontWeight: "bold" }}>
                      Send Vitals Request to Nurse
                    </button>
                  </form>
                </div>

              </div>
            )}

            {vitals.length === 0 ? (
              <div className="no-data-alert">
                {selectedPatient ? "⚠️ No health logs recorded inside the Vitals table for this patient." : "💡 Please select a patient from the dropdown menu above."}
              </div>
            ) : (
              <div className="vitals-content">
                <div className="latest-vitals-cards">
                  <div className="vital-mini-box temp"><span className="icon">🌡️</span><div><p>Temperature</p><h4>{vitals[0].temperature}°C</h4></div></div>
                  <div className="vital-mini-box bp"><span className="icon">🩸</span><div><p>Blood Pressure</p><h4>{vitals[0].blood_pressure}</h4></div></div>
                  <div className="vital-mini-box pulse"><span className="icon">❤️</span><div><p>Pulse Rate</p><h4>{vitals[0].pulse} BPM</h4></div></div>
                  <div className="vital-mini-box oxygen"><span className="icon">💨</span><div><p>Oxygen Level</p><h4>{vitals[0].oxygen_level}%</h4></div></div>
                </div>
                <div className="table-responsive">
                  <h4>📊 Log Entry History</h4>
                  <table className="vitals-table">
                    <thead>
                      <tr><th>Record Ref ID</th><th>Temperature</th><th>Blood Pressure</th><th>Pulse Rate</th><th>Oxygen Level</th></tr>
                    </thead>
                    <tbody>
                      {vitals.map((v) => (
                        <tr key={v.id}>
                          <td className="date-cell">Record Entry #{v.id}</td>
                          <td>{v.temperature}°C</td><td>{v.blood_pressure}</td><td>{v.pulse} bpm</td><td>{v.oxygen_level}%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}