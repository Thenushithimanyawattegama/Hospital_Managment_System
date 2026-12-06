import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

import Pharmacy from "./Pharmacy";
import Cart from "./Cart";
import OrderHistory from "./OrderHistory";

export default function PatientDashboard() {
  const navigate = useNavigate();

  // ================= USER =================
  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;

  const patientId = user?.id || user?._id;
  const name = user?.name || "Patient";

  // ================= STATES =================
  const [appointments, setAppointments] = useState([]);
  const [messages, setMessages] = useState([]);
  const [nurses, setNurses] = useState([]);
  const [patientReports, setPatientReports] = useState([]);

  const [newMessage, setNewMessage] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState("");
  
  // Persist Active Tab on Refresh
  const [activeTab, setActiveTab] = useState(() => {
    return localStorage.getItem("dashboard_active_tab") || "appointments";
  });

  // Persist Active Tracking Order on Refresh
  const [activeTrackingOrder, setActiveTrackingOrder] = useState(() => {
    const savedOrder = localStorage.getItem("active_tracking_order");
    return savedOrder ? JSON.parse(savedOrder) : null;
  });

  // Report Upload Section States
  const [reportDoctorId, setReportDoctorId] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);

  const [loading, setLoading] = useState(false);

  // ================= SYNC TO LOCALSTORAGE =================
  useEffect(() => {
    localStorage.setItem("dashboard_active_tab", activeTab);
  }, [activeTab]);

  useEffect(() => {
    if (activeTrackingOrder) {
      localStorage.setItem("active_tracking_order", JSON.stringify(activeTrackingOrder));
    } else {
      localStorage.removeItem("active_tracking_order");
    }
  }, [activeTrackingOrder]);

  // ================= LOGIN CHECK =================
  useEffect(() => {
    if (!patientId) {
      alert("Please login first.");
      navigate("/patient-login");
    }
  }, [patientId, navigate]);

  // ================= LOAD APPOINTMENTS =================
  const loadAppointments = async () => {
    try {
      setLoading(true);
      const res = await API.get(`/appointments/patient/${patientId}`);
      const data = res.data?.appointments || res.data?.data || res.data?.result || res.data;
      setAppointments(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setAppointments([]);
    } finally {
      setLoading(false);
    }
  };

  // ================= LOAD MESSAGES =================
  const loadMessages = async () => {
    try {
      const res = await API.get(`/messages/patient/${patientId}`);
      const data = res.data?.messages || res.data?.data || res.data;
      setMessages(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    }
  };

  // ================= LOAD NURSES =================
  const loadNurses = async () => {
    try {
      const res = await API.get("/nurse");
      const data = res.data?.nurses || res.data?.data || res.data;
      setNurses(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    }
  };

  // ================= LOAD REPORTS =================
  const loadPatientReports = async () => {
    try {
      const res = await API.get(`/reports/patient/${patientId}`);
      setPatientReports(res.data || []);
    } catch (err) {
      console.error("Error fetching patient reports:", err);
    }
  };

  // ================= LIVE ORDER POLLING =================
  useEffect(() => {
   
    const targetId = activeTrackingOrder?.id;
    if (!targetId) return;

    const checkLiveStatus = async () => {
      try {
        const res = await API.get(`/pharmacy/orders/${targetId}`);
        if (res.data && res.data.status) {
          setActiveTrackingOrder(prev => ({ ...prev, status: res.data.status }));
        } else {
          throw new Error("No backend data, fallback to local");
        }
      } catch (err) {
        const localOrders = JSON.parse(localStorage.getItem("db_orders")) || [];
        const currentOrder = localOrders.find(o => String(o.id) === String(targetId));
        if (currentOrder && currentOrder.status !== activeTrackingOrder.status) {
          setActiveTrackingOrder(prev => ({ ...prev, status: currentOrder.status }));
        }
      }
    };

    const trackingInterval = setInterval(checkLiveStatus, 3000);
    return () => clearInterval(trackingInterval);
  }, [activeTrackingOrder?.id, activeTrackingOrder?.status]);

  // ================= INITIAL LOAD =================
  useEffect(() => {
    if (!patientId) return;

    loadAppointments();
    loadMessages();
    loadNurses();
    loadPatientReports();

    const timer = setInterval(() => {
      loadAppointments();
      loadMessages();
    }, 5000);

    return () => clearInterval(timer);
  }, [patientId]);

  // ================= SEND MESSAGE =================
  const sendMessage = async () => {
    if (!selectedDoctor) {
      alert("Please select a doctor.");
      return;
    }
    if (!newMessage.trim()) {
      alert("Enter your message.");
      return;
    }

    try {
      await API.post("/messages/send", {
        patient_id: patientId,
        doctor_id: selectedDoctor,
        message: newMessage,
      });
      setNewMessage("");
      loadMessages();
    } catch (err) {
      console.error(err);
      alert("Message sending failed.");
    }
  };

  // ================= UPLOAD REPORT =================
  const handleReportUpload = async (e) => {
    e.preventDefault();

    if (!reportDoctorId) {
      alert("Please select a doctor.");
      return;
    }
    if (!selectedFile) {
      alert("Please select a file.");
      return;
    }

    const docObj = uniqueDoctors.find((d) => String(d.doctor_id) === String(reportDoctorId));

    const formData = new FormData();
    formData.append("patient_id", patientId);
    formData.append("doctor_id", reportDoctorId);
    formData.append("doctor_name", docObj?.doctor_name || "");
    formData.append("report", selectedFile);

    try {
      await API.post("/reports/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("Report uploaded successfully!");
      setSelectedFile(null);
      setReportDoctorId("");
      loadPatientReports();
    } catch (err) {
      console.error(err);
      alert("Failed to upload report.");
    }
  };

  // ================= LOGOUT =================
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("dashboard_active_tab");
    localStorage.removeItem("active_tracking_order");
    navigate("/");
  };

  // ================= UNIQUE DOCTORS =================
  const uniqueDoctors = [
    ...new Map(
      appointments.map((a) => [
        a.doctor_id,
        {
          doctor_id: a.doctor_id,
          doctor_name: a.doctor_name,
        },
      ])
    ).values(),
  ];

  // Helper calculation to set tracking slider active steps
  const getStepProgress = (status, method) => {
    if (method === "delivery") {
      if (status === "Processing Order") return 33;
      if (status === "Out for Delivery") return 66;
      if (status === "Completed") return 100;
    } else {
      if (status === "Processing Order") return 50;
      if (status === "Ready for Pickup" || status === "Completed") return 100;
    }
    return 0;
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* ================= SIDEBAR ================= */}
      <div style={{ width: 250, background: "#1e293b", color: "white", padding: 20 }}>
        <h2>🏥 Patient Panel</h2>
        <p>Welcome {name}</p>
        <hr />
        <p style={{ cursor: "pointer" }} onClick={() => setActiveTab("appointments")}>📅 Appointments</p>
        <p style={{ cursor: "pointer" }} onClick={() => setActiveTab("reports")}>📄 Reports</p>
        <p style={{ cursor: "pointer" }} onClick={() => setActiveTab("pharmacy")}>💊 Pharmacy</p>
        <p style={{ cursor: "pointer" }} onClick={() => setActiveTab("cart")}>🛒 Cart</p>
        {activeTrackingOrder && (
          <p style={{ cursor: "pointer", color: "#28a745", fontWeight: "bold" }} onClick={() => setActiveTab("tracking")}>🛵 Live Order Tracker</p>
        )}
        <hr />
        <p style={{ color: "red", cursor: "pointer" }} onClick={logout}>🚪 Logout</p>
      </div>

      {/* ================= CONTENT ================= */}
      <div style={{ flex: 1, padding: 20, background: "#f1f5f9" }}>
        {/* APPOINTMENTS */}
        {activeTab === "appointments" && (
          <>
            <h2>Appointments</h2>
            {loading && <p>Loading...</p>}
            {appointments.length === 0 ? (
              <p>No appointments found.</p>
            ) : (
              appointments.map((a, i) => (
                <div key={a.id || i} style={{ background: "white", padding: 15, marginBottom: 10, borderRadius: 10 }}>
                  <p><b>Doctor:</b> {a.doctor_name}</p>
                  <p><b>Date:</b> {new Date(a.appointment_date).toLocaleDateString("en-GB")}</p>
                  <p><b>Time:</b> {a.appointment_time}</p>
                  <p><b>Status:</b> {a.status?.toUpperCase()}</p>
                  <p><b>Patient:</b> {a.patient_name}</p>
                </div>
              ))
            )}
          </>
        )}

        {/* MESSAGES */}
        {activeTab === "messages" && (
          <>
            <h2>Messages</h2>
            <select value={selectedDoctor} onChange={(e) => setSelectedDoctor(e.target.value)}>
              <option value="">Select Doctor</option>
              {uniqueDoctors.map((d, i) => (
                <option key={i} value={d.doctor_id}>{d.doctor_name}</option>
              ))}
            </select>
            <br /><br />
            <textarea value={newMessage} onChange={(e) => setNewMessage(e.target.value)} style={{ width: "100%", height: 100 }} />
            <br /><br />
            <button onClick={sendMessage}>Send</button>
            <hr />
            {messages.length === 0 ? (
              <p>No messages.</p>
            ) : (
              messages.map((m, i) => (
                <div key={m.id || i}>
                  <b>{m.doctor_name}</b>
                  <p>{m.message}</p>
                  <hr />
                </div>
              ))
            )}
          </>
        )}

        {/* REPORTS */}
        {activeTab === "reports" && (
          <div style={{ background: "white", padding: 20, borderRadius: 10 }}>
            <h2>Upload Medical Report</h2>
            <form onSubmit={handleReportUpload}>
              <label><b>Select Doctor:</b></label><br />
              <select value={reportDoctorId} onChange={(e) => setReportDoctorId(e.target.value)} style={{ padding: "8px", width: "100%", maxWidth: "400px", margin: "10px 0" }}>
                <option value="">-- Choose Doctor --</option>
                {uniqueDoctors.map((d, i) => (
                  <option key={i} value={d.doctor_id}>{d.doctor_name}</option>
                ))}
              </select>
              <br /><br />
              <label><b>Choose File (PDF/Image):</b></label><br />
              <input type="file" onChange={(e) => setSelectedFile(e.target.files[0])} style={{ margin: "10px 0" }} />
              <br /><br />
              <button type="submit" style={{ padding: "10px 20px" }}>Upload Report</button>
            </form>

            <hr style={{ margin: "30px 0" }} />
            <h3>Your Uploaded Reports History</h3>
            {patientReports.length === 0 ? (
              <p>No reports uploaded yet.</p>
            ) : (
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ background: "#f1f5f9", textAlign: "left" }}>
                    <th style={{ padding: "10px" }}>Doctor Sent To</th>
                    <th style={{ padding: "10px" }}>File Link</th>
                    <th style={{ padding: "10px" }}>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {patientReports.map((r) => (
                    <tr key={r.id} style={{ borderBottom: "1px solid #e2e8f0" }}>
                      <td style={{ padding: "10px" }}>{r.doctor_name}</td>
                      <td style={{ padding: "10px" }}><a href={`http://localhost:5000/uploads/${r.file_name}`} target="_blank" rel="noreferrer">View</a></td>
                      <td style={{ padding: "10px" }}>{new Date(r.created_at).toLocaleDateString("en-GB")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {/* LIVE TRACKING SLIDER WORKSPACE TAB */}
        {activeTab === "tracking" && activeTrackingOrder && (
          <div style={{ padding: "20px", fontFamily: "sans-serif", maxWidth: "550px", margin: "20px auto" }}>
            <div style={{ background: "#fff", padding: "30px", borderRadius: "16px", textAlign: "center", boxShadow: "0 10px 25px rgba(0,0,0,0.05)", border: "1px solid #e2e8f0" }}>
              <h2 style={{ color: "#28a745", marginTop: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: "10px" }}>
                {activeTrackingOrder.delivery_method === "delivery" ? "🛵" : "🏪"} Live Tracker Slider
              </h2>
              
              <p style={{ fontSize: "14px", color: "#64748b", margin: "5px 0" }}>
  {/* activeTrackingOrder.id තුළ දැනටමත් ORD- පවතින බැවින් කෙලින්ම display කරන්න */}
  <strong>Order ID:</strong> {activeTrackingOrder.id}
</p>
              <p style={{ fontSize: "12px", background: "#e2e8f0", display: "inline-block", padding: "3px 10px", borderRadius: "20px", fontWeight: "bold" }}>
                Fulfillment: {activeTrackingOrder.delivery_method?.toUpperCase()}
              </p>
              
              <hr style={{ border: "none", height: "1px", background: "#cbd5e1", margin: "25px 0" }} />
              
              <div style={{ position: "relative", margin: "40px 10px 60px 10px" }}>
                <div style={{ position: "absolute", top: "50%", left: 0, right: 0, height: "6px", background: "#e2e8f0", transform: "translateY(-50%)", borderRadius: "3px", zIndex: 1 }}></div>
                <div style={{ position: "absolute", top: "50%", left: 0, width: `${getStepProgress(activeTrackingOrder.status, activeTrackingOrder.delivery_method)}%`, height: "6px", background: "#28a745", transform: "translateY(-50%)", borderRadius: "3px", zIndex: 2, transition: "width 0.5s ease" }}></div>

                {activeTrackingOrder.delivery_method === "delivery" ? (
                  <div style={{ display: "flex", justifyContent: "space-between", position: "relative", zIndex: 3 }}>
                    <div style={{ textAlign: "center", width: "80px", marginLeft: "-40px" }}>
                      <div style={{ width: "24px", height: "24px", borderRadius: "50%", background: "#28a745", color: "white", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: "bold" }}>✓</div>
                      <span style={{ fontSize: "12px", fontWeight: "bold", display: "block", marginTop: "8px" }}>Confirmed</span>
                    </div>
                    <div style={{ textAlign: "center", width: "80px" }}>
                      <div style={{ width: "24px", height: "24px", borderRadius: "50%", background: getStepProgress(activeTrackingOrder.status, "delivery") >= 33 ? "#28a745" : "#fff", border: "2px solid #28a745", color: getStepProgress(activeTrackingOrder.status, "delivery") >= 33 ? "white" : "#28a745", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: "bold" }}>
                        {getStepProgress(activeTrackingOrder.status, "delivery") > 33 ? "✓" : "⏳"}
                      </div>
                      <span style={{ fontSize: "12px", fontWeight: activeTrackingOrder.status === "Processing Order" ? "bold" : "normal", display: "block", marginTop: "8px" }}>Processing</span>
                    </div>
                    <div style={{ textAlign: "center", width: "80px" }}>
                      <div style={{ width: "24px", height: "24px", borderRadius: "50%", background: getStepProgress(activeTrackingOrder.status, "delivery") >= 66 ? "#28a745" : "#fff", border: "2px solid #cbd5e1", color: getStepProgress(activeTrackingOrder.status, "delivery") >= 66 ? "white" : "#94a3b8", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: "bold" }}>
                        {getStepProgress(activeTrackingOrder.status, "delivery") > 66 ? "✓" : "○"}
                      </div>
                      <span style={{ fontSize: "12px", fontWeight: activeTrackingOrder.status === "Out for Delivery" ? "bold" : "normal", display: "block", marginTop: "8px" }}>On the Way</span>
                    </div>
                    <div style={{ textAlign: "center", width: "80px", marginRight: "-40px" }}>
                      <div style={{ width: "24px", height: "24px", borderRadius: "50%", background: activeTrackingOrder.status === "Completed" ? "#28a745" : "#fff", border: "2px solid #cbd5e1", color: activeTrackingOrder.status === "Completed" ? "white" : "#94a3b8", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: "bold" }}>
                        {activeTrackingOrder.status === "Completed" ? "🎉" : "○"}
                      </div>
                      <span style={{ fontSize: "12px", fontWeight: activeTrackingOrder.status === "Completed" ? "bold" : "normal", display: "block", marginTop: "8px" }}>Arrived</span>
                    </div>
                  </div>
                ) : (
                  // ... (ඉහත කේතයන් සාමාන්‍ය පරිදි)
  <div style={{ display: "flex", justifyContent: "space-between", position: "relative", zIndex: 3 }}>
    <div style={{ textAlign: "center", width: "100px", marginLeft: "-30px" }}>
      <div style={{ width: "24px", height: "24px", borderRadius: "50%", background: "#28a745", color: "white", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: "bold" }}>✓</div>
      <span style={{ fontSize: "12px", fontWeight: "bold", display: "block", marginTop: "8px" }}>Confirmed</span>
    </div>
    
    <div style={{ textAlign: "center", width: "100px" }}>
      <div style={{ width: "24px", height: "24px", borderRadius: "50%", background: activeTrackingOrder.status === "Completed" ? "#28a745" : "#fff", border: "2px solid #cbd5e1", color: activeTrackingOrder.status === "Completed" ? "white" : "#94a3b8", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: "bold" }}>
        {activeTrackingOrder.status === "Completed" ? "✓" : "⏳"}
      </div>
      <span style={{ fontSize: "12px", fontWeight: activeTrackingOrder.status === "Completed" ? "bold" : "normal", display: "block", marginTop: "8px" }}>Ready for Pickup</span>
    </div>
  </div>
)}
                
              </div>

              <div style={{ background: "#f8fafc", padding: "15px", borderRadius: "10px", border: "1px solid #e2e8f0" }}>
                <p style={{ margin: 0, fontSize: "15px" }}>Status: <strong style={{ color: "#28a745" }}>{activeTrackingOrder.status}</strong></p>
              </div>
              
              <button 
                onClick={() => { setActiveTrackingOrder(null); setActiveTab("pharmacy"); }}
                style={{ marginTop: "15px", background: "#e2e8f0", border: "none", padding: "8px 15px", borderRadius: "5px", cursor: "pointer" }}
              >
                Clear Tracking Display
              </button>
            </div>
          </div>
        )}

        {/* NURSES, PHARMACY, CART, ORDERS COMPONENTS */}
        {activeTab === "nurses" && nurses.map((n, i) => (
          <div key={n.id || i}><h3>{n.name}</h3><p>{n.email}</p><p>{n.ward}</p><hr /></div>
        ))}
        {activeTab === "pharmacy" && <Pharmacy />}
        {activeTab === "cart" && <Cart onOrderCreated={(order) => { setActiveTrackingOrder(order); setActiveTab("tracking"); }} />}
        {/* Change this line */}
{activeTab === "orders" && <OrderHistory patientId={patientId} />}
      </div>
    </div>
  );
}