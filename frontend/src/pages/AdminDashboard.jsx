import { useEffect, useState } from "react";
import API from "../services/api";
import * as XLSX from "xlsx";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Pie } from "react-chartjs-2";

// Register ChartJS modules
ChartJS.register(ArcElement, Tooltip, Legend);

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard"); // Default to Dashboard Slider view
  const [loading, setLoading] = useState(false);

  const [pendingDoctors, setPendingDoctors] = useState([]);
  const [approvedDoctors, setApprovedDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [staff, setStaff] = useState([]);
  const [contactMessages, setContactMessages] = useState([]);

  // CMS State for Home & About page text strings
  const [cmsForm, setCmsForm] = useState({
    home_title: "Hospital Management System",
    home_subtitle: "Caring for Life, Every Moment",
    about_who_we_are: "Our Hospital Management System is designed to simplify healthcare services...",
    about_mission: "To provide high-quality healthcare solutions with modern technology...",
    about_vision: "To become a leading digital healthcare platform that enhances patient experience...",
  });

  const [slotData, setSlotData] = useState({});
  const [staffForm, setStaffForm] = useState({
    full_name: "",
    email: "",
    password: "",
    role: "nurse",
  });

  useEffect(() => {
    // Load all baseline counts up front to ensure dashboard calculations display immediately
    loadAllData();
  }, [activeTab]);

  const loadAllData = async () => {
    setLoading(true);
    try {
      const [pendingRes, approvedRes, patientRes, staffRes, msgRes] = await Promise.all([
        API.get("/admin/pending-doctors").catch(() => ({ data: [] })),
        API.get("/admin/approved-doctors").catch(() => ({ data: [] })),
        API.get("/admin/patients").catch(() => ({ data: [] })),
        API.get("/staff").catch(() => ({ data: [] })),
        API.get("/admin/contact-messages").catch(() => ({ data: [] }))
      ]);

      setPendingDoctors(pendingRes.data);
      setApprovedDoctors(approvedRes.data);
      setPatients(patientRes.data);
      setStaff(staffRes.data);
      setContactMessages(msgRes.data);

      if (activeTab === "cms") {
        const cmsRes = await API.get("/cms/content");
        if (cmsRes.data && Object.keys(cmsRes.data).length > 0) {
          setCmsForm(cmsRes.data);
        }
      }
    } catch (error) {
      console.error("Error loading dashboard data:", error);
    }
    setLoading(false);
  };

  // ================= EXCEL EXPORT FUNCTIONALITY =================
  const downloadExcel = (data, fileName) => {
    if (data.length === 0) return alert("No data available to download.");
    
    // Format headers and properties cleanly
    const sanitizedData = data.map(({ id, password, image, cv, ...rest }) => rest);
    const worksheet = XLSX.utils.json_to_sheet(sanitizedData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Report");
    XLSX.writeFile(workbook, `${fileName}_Report.xlsx`);
  };

  // ================= PIE CHART DATA SETUP =================
  const systemDistributionData = {
    labels: ["Approved Doctors", "Pending Doctors", "Patients", "Staff Members"],
    datasets: [
      {
        label: "Total Registrations",
        data: [approvedDoctors.length, pendingDoctors.length, patients.length, staff.length],
        backgroundColor: ["#10b981", "#f59e0b", "#3b82f6", "#8b5cf6"],
        borderWidth: 1,
      },
    ],
  };

  const staffRoleDistribution = {
    labels: [...new Set(staff.map(s => s.role))],
    datasets: [
      {
        label: "Staff Roles",
        data: [...new Set(staff.map(s => s.role))].map(role => staff.filter(s => s.role === role).length),
        backgroundColor: ["#ec4899", "#8b5cf6", "#06b6d4", "#eab308", "#64748b"],
        borderWidth: 1,
      },
    ],
  };

  // ================= CMS MANAGEMENT =================
  const updateCMS = async () => {
    try {
      const { home_title, home_subtitle, about_who_we_are, about_mission, about_vision } = cmsForm;
      await API.put("/cms/update", { home_title, home_subtitle, about_who_we_are, about_mission, about_vision });
      alert("Page contents updated successfully!");
      loadAllData(); 
    } catch (error) {
      console.log(error);
      alert("Failed to update content");
    }
  };

  // ================= DOCTOR ACTIONS =================
  const approveDoctor = async (id) => {
    try {
      await API.put(`/admin/approve-doctor/${id}`);
      alert("Doctor Approved Successfully");
      loadAllData();
    } catch (error) {
      console.log(error);
    }
  };

  

  const rejectDoctor = async (id) => {
    try {
      await API.put(`/admin/reject-doctor/${id}`);
      alert("Doctor Rejected");
      loadAllData();
    } catch (error) {
      console.log(error);
    }
  };

  // ================= SLOT MANAGEMENT =================
  const handleSlotChange = (doctorId, field, value) => {
    setSlotData((prev) => ({
      ...prev,
      [doctorId]: { ...prev[doctorId], [field]: value },
    }));
  };

  const addSlot = async (doctorId) => {
    const slot = slotData[doctorId];
    if (!slot?.date || !slot?.time) {
      return alert("Select date and time");
    }
    try {
      await API.post("/slots/add-slot", {
        doctor_id: doctorId,
        slot_date: slot.date,
        slot_time: slot.time,
      });
      alert("Slot Added Successfully");
      setSlotData((prev) => ({
        ...prev,
        [doctorId]: { date: "", time: "" },
      }));
    } catch (error) {
      console.log(error);
      alert("Failed to add slot");
    }
  };

  // ================= STAFF =================
  const addStaff = async () => {
    try {
      await API.post("/staff/add", staffForm);
      alert("Staff Added Successfully");
      setStaffForm({ full_name: "", email: "", password: "", role: "nurse" });
      loadAllData();
    } catch (error) {
      console.log(error);
      const errorMessage = error.response?.data?.error || "Failed to add staff";
      alert(errorMessage);
    }
  };

  const deleteStaff = async (id) => {
    if (!window.confirm("Delete Staff Member?")) return;
    try {
      await API.delete(`/staff/${id}`);
      loadAllData();
    } catch (error) {
      console.log(error);
    }
  };

  // ================= CONTACT MESSAGES =================
  const deleteMessage = async (id) => {
    if (!window.confirm("Delete this message?")) return;
    try {
      await API.delete(`/admin/contact-messages/${id}`);
      loadAllData();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={styles.container}>
      {/* ================= SIDEBAR ================= */}
      <div style={styles.sidebar}>
        <h2>🩺 Admin Panel</h2>
        <button style={btn(activeTab === "dashboard")} onClick={() => setActiveTab("dashboard")}>
          📊 Summary Dashboard
        </button>
        <button style={btn(activeTab === "pending")} onClick={() => setActiveTab("pending")}>
          Pending Doctors ({pendingDoctors.length})
        </button>
        <button style={btn(activeTab === "approved")} onClick={() => setActiveTab("approved")}>
          Approved Doctors ({approvedDoctors.length})
        </button>
        <button style={btn(activeTab === "patients")} onClick={() => setActiveTab("patients")}>
          Patients ({patients.length})
        </button>
        <button style={btn(activeTab === "staff")} onClick={() => setActiveTab("staff")}>
          Staff Members ({staff.length})
        </button>
        <button style={btn(activeTab === "messages")} onClick={() => setActiveTab("messages")}>
          📬 Messages ({contactMessages.length})
        </button>
        <button style={btn(activeTab === "cms")} onClick={() => setActiveTab("cms")}>
          Manage Pages (CMS)
        </button>
      </div>

      {/* ================= MAIN CONTENT ================= */}
      <div style={styles.main}>
        {loading && <h2>Loading...</h2>}

        {/* ================= NEW REPORT SUMMARY SLIDER & PIE CHARTS ================= */}
        {activeTab === "dashboard" && !loading && (
          <div>
            <h2 style={{ marginBottom: "20px" }}>Metrics Summary & Visual Analytics</h2>
            
            {/* Horizontal Slider Layout for Cards */}
            <div style={styles.sliderContainer}>
              <div style={{ ...styles.sliderCard, borderLeft: "5px solid #10b981" }}>
                <h3>Approved Doctors</h3>
                <h1 style={{ margin: "10px 0" }}>{approvedDoctors.length}</h1>
                <button style={styles.downloadBtn} onClick={() => downloadExcel(approvedDoctors, "Approved_Doctors")}>
                  📥 Export Excel
                </button>
              </div>

              <div style={{ ...styles.sliderCard, borderLeft: "5px solid #f59e0b" }}>
                <h3>Pending Requests</h3>
                <h1 style={{ margin: "10px 0" }}>{pendingDoctors.length}</h1>
                <button style={styles.downloadBtn} onClick={() => downloadExcel(pendingDoctors, "Pending_Doctors")}>
                  📥 Export Excel
                </button>
              </div>

              <div style={{ ...styles.sliderCard, borderLeft: "5px solid #3b82f6" }}>
                <h3>Total Patients</h3>
                <h1 style={{ margin: "10px 0" }}>{patients.length}</h1>
                <button style={styles.downloadBtn} onClick={() => downloadExcel(patients, "Patients")}>
                  📥 Export Excel
                </button>
              </div>

              <div style={{ ...styles.sliderCard, borderLeft: "5px solid #8b5cf6" }}>
                <h3>Staff Members</h3>
                <h1 style={{ margin: "10px 0" }}>{staff.length}</h1>
                <button style={styles.downloadBtn} onClick={() => downloadExcel(staff, "Staff_Members")}>
                  📥 Export Excel
                </button>
              </div>
            </div>

            {/* Pie Chart Display Framework */}
            <div style={{ display: "flex", gap: "30px", marginTop: "30px", flexWrap: "wrap" }}>
              <div style={{ ...styles.card, flex: 1, minWidth: "300px", display: "flex", flexDirection: "column", alignItems: "center" }}>
                <h3>System Records Distribution</h3>
                <div style={{ width: "280px", height: "280px", marginTop: "15px" }}>
                  <Pie data={systemDistributionData} options={{ responsive: true, maintainAspectRatio: false }} />
                </div>
              </div>

              <div style={{ ...styles.card, flex: 1, minWidth: "300px", display: "flex", flexDirection: "column", alignItems: "center" }}>
                <h3>Staff Allocation By Role</h3>
                <div style={{ width: "280px", height: "280px", marginTop: "15px" }}>
                  {staff.length > 0 ? (
                    <Pie data={staffRoleDistribution} options={{ responsive: true, maintainAspectRatio: false }} />
                  ) : (
                    <p style={{ marginTop: "100px", color: "#64748b" }}>No staff configurations found</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= PENDING DOCTORS ================= */}
        {activeTab === "pending" && !loading && (
          <div style={styles.grid}>
            {pendingDoctors.map((doctor) => (
              <div key={doctor.id} style={styles.card}>
                <img src={`http://localhost:5000/uploads/${doctor.image}`} alt="" style={styles.image} />
                <h3>{doctor.full_name}</h3>
                <p>{doctor.email}</p>
                <p>{doctor.education}</p>
                <a href={`http://localhost:5000/uploads/${doctor.cv}`} target="_blank" rel="noreferrer">
                  View CV
                </a>
                <div style={styles.row}>
                  <button style={styles.approve} onClick={() => approveDoctor(doctor.id)}>Approve</button>
                  <button style={styles.reject} onClick={() => rejectDoctor(doctor.id)}>Reject</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ================= APPROVED DOCTORS ================= */}
        {activeTab === "approved" && !loading && (
          <div style={styles.grid}>
            {approvedDoctors.map((doctor) => (
              <div key={doctor.id} style={styles.card}>
                <img src={`http://localhost:5000/uploads/${doctor.image}`} alt="" style={styles.image} />
                <h3>{doctor.full_name}</h3>
                <p>{doctor.email}</p>
                <p>{doctor.education}</p>
                <span style={styles.badge}>Approved Doctor ✔</span>
                <hr />
                <h4>Add Available Slot</h4>
                <input
                  type="date"
                  style={styles.input}
                  value={slotData[doctor.id]?.date || ""}
                  onChange={(e) => handleSlotChange(doctor.id, "date", e.target.value)}
                />
                <input
                  type="time"
                  style={styles.input}
                  value={slotData[doctor.id]?.time || ""}
                  onChange={(e) => handleSlotChange(doctor.id, "time", e.target.value)}
                />
                <button style={styles.slotBtn} onClick={() => addSlot(doctor.id)}>Add Slot</button>
              </div>
            ))}
          </div>
        )}

        {/* ================= PATIENTS ================= */}
        {activeTab === "patients" && !loading && (
          <div style={styles.grid}>
            {patients.map((patient) => (
              <div key={patient.id} style={styles.card}>
                <h3>{patient.name}</h3>
                <p>{patient.email}</p>
                <p>{patient.mobile}</p>
                <span style={styles.patientBadge}>Patient</span>
              </div>
            ))}
          </div>
        )}

        {/* ================= STAFF ================= */}
        {activeTab === "staff" && !loading && (
          <>
            <div style={styles.card}>
              <h2>Add Staff Member</h2>
              <input
                style={styles.input}
                placeholder="Full Name"
                value={staffForm.full_name}
                onChange={(e) => setStaffForm({ ...staffForm, full_name: e.target.value })}
              />
              <input
                style={styles.input}
                placeholder="Email"
                value={staffForm.email}
                onChange={(e) => setStaffForm({ ...staffForm, email: e.target.value })}
              />
              <input
                type="password"
                style={styles.input}
                placeholder="Password"
                value={staffForm.password}
                onChange={(e) => setStaffForm({ ...staffForm, password: e.target.value })}
              />
              <select
                style={styles.input}
                value={staffForm.role}
                onChange={(e) => setStaffForm({ ...staffForm, role: e.target.value })}
              >
                <option value="nurse">Nurse</option>
                <option value="pharmacy">Pharmacy</option>
                <option value="receptionist">Receptionist</option>
                <option value="lab_assistant">Lab Assistant</option>
                <option value="other">Other</option>
              </select>
              <button style={styles.slotBtn} onClick={addStaff}>Add Staff</button>
            </div>
            <br />
            <div style={styles.grid}>
              {staff.map((member) => (
                <div key={member.id} style={styles.card}>
                  <h3>{member.full_name}</h3>
                  <p>{member.email}</p>
                  <span style={styles.patientBadge}>{member.role}</span>
                  <br /><br />
                  <button style={styles.reject} onClick={() => deleteStaff(member.id)}>Delete</button>
                </div>
              ))}
            </div>
          </>
        )}

        {/* ================= CONTACT MESSAGES ================= */}
        {activeTab === "messages" && !loading && (
          <div style={styles.grid}>
            {contactMessages.length === 0 ? (
              <p style={{ color: "#64748b" }}>No messages found.</p>
            ) : (
              contactMessages.map((msg) => (
                <div key={msg.id} style={styles.card}>
                  <h3 style={{ color: "#0d6efd" }}>{msg.name}</h3>
                  <p><strong>Email:</strong> {msg.email}</p>
                  <p><strong>Phone:</strong> {msg.phone || "N/A"}</p>
                  <hr style={{ margin: "10px 0", border: "0", borderTop: "1px solid #eee" }} />
                  <p style={{ background: "#f8fafc", padding: "10px", borderRadius: "5px" }}>{msg.message}</p>
                  <p style={{ fontSize: "12px", color: "#94a3b8", marginTop: "10px" }}>
                    Received: {new Date(msg.created_at).toLocaleString()}
                  </p>
                  <button style={{ ...styles.reject, marginTop: "10px" }} onClick={() => deleteMessage(msg.id)}>
                    Delete Message
                  </button>
                </div>
              ))
            )}
          </div>
        )}

        {/* ================= CMS MANAGEMENT ================= */}
        {activeTab === "cms" && !loading && (
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div style={styles.card}>
              <h2>Edit Home Page Content</h2>
              <label>Home Page Title</label>
              <input
                style={styles.input}
                value={cmsForm.home_title || ""}
                onChange={(e) => setCmsForm({ ...cmsForm, home_title: e.target.value })}
              />
              <label style={{ display: "block", marginTop: "10px" }}>Home Page Subtitle</label>
              <input
                style={styles.input}
                value={cmsForm.home_subtitle || ""}
                onChange={(e) => setCmsForm({ ...cmsForm, home_subtitle: e.target.value })}
              />
            </div>

            <div style={styles.card}>
              <h2>Edit About Page Content</h2>
              <label>Who We Are</label>
              <textarea
                style={{ ...styles.input, height: "80px", fontFamily: "Arial" }}
                value={cmsForm.about_who_we_are || ""}
                onChange={(e) => setCmsForm({ ...cmsForm, about_who_we_are: e.target.value })}
              />
              <label style={{ display: "block", marginTop: "10px" }}>Our Mission</label>
              <textarea
                style={{ ...styles.input, height: "80px", fontFamily: "Arial" }}
                value={cmsForm.about_mission || ""}
                onChange={(e) => setCmsForm({ ...cmsForm, about_mission: e.target.value })}
              />
              <label style={{ display: "block", marginTop: "10px" }}>Our Vision</label>
              <textarea
                style={{ ...styles.input, height: "80px", fontFamily: "Arial" }}
                value={cmsForm.about_vision || ""}
                onChange={(e) => setCmsForm({ ...cmsForm, about_vision: e.target.value })}
              />
            </div>
            <button style={{ ...styles.slotBtn, padding: "15px", fontSize: "16px" }} onClick={updateCMS}>
              Save Content Changes
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: { display: "flex", minHeight: "100vh", fontFamily: "Arial" },
  sidebar: { width: "250px", background: "#0f172a", color: "#fff", padding: "20px", display: "flex", flexDirection: "column", gap: "10px" },
  main: { flex: 1, padding: "20px", background: "#f1f5f9" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: "20px" },
  card: { background: "#fff", padding: "20px", borderRadius: "10px", boxShadow: "0 2px 10px rgba(0,0,0,0.1)" },
  image: { width: "100px", height: "100px", borderRadius: "50%", objectFit: "cover" },
  row: { display: "flex", gap: "10px", marginTop: "10px" },
  approve: { flex: 1, background: "green", color: "#fff", border: "none", padding: "10px", borderRadius: "5px", cursor: "pointer" },
  reject: { flex: 1, background: "red", color: "#fff", border: "none", padding: "10px", borderRadius: "5px", cursor: "pointer" },
  badge: { background: "green", color: "#fff", padding: "6px 10px", borderRadius: "5px" },
  patientBadge: { background: "#2563eb", color: "#fff", padding: "6px 10px", borderRadius: "5px" },
  input: { width: "100%", padding: "10px", marginTop: "5px", boxSizing: "border-box" },
  slotBtn: { width: "100%", marginTop: "10px", padding: "10px", border: "none", borderRadius: "5px", background: "#2563eb", color: "#fff", cursor: "pointer" },
  
  sliderContainer: { display: "flex", gap: "20px", overflowX: "auto", paddingBottom: "15px", scrollbarWidth: "thin" },
  sliderCard: { minWidth: "220px", flex: "1", background: "#fff", padding: "20px", borderRadius: "10px", boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)" },
  downloadBtn: { width: "100%", border: "1px solid #cbd5e1", padding: "8px", borderRadius: "5px", background: "#fff", color: "#334155", cursor: "pointer", fontSize: "13px", fontWeight: "bold" }
};

const btn = (active) => ({
  padding: "12px",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
  background: active ? "#2563eb" : "#1e293b",
  color: "#fff",
  textAlign: "left"
});