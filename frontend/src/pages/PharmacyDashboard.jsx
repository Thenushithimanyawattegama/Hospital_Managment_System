import { useEffect, useState } from "react";
import API from "../services/api";

export default function PharmacyDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard"); // Navigation states: "dashboard", "orders", "inventory"
  const [medicines, setMedicines] = useState([]);
  const [orders, setOrders] = useState([]);

  // Filter States
  const [invSearch, setInvSearch] = useState("");
  const [invCategoryFilter, setInvCategoryFilter] = useState("All");
  const [invStatusFilter, setInvStatusFilter] = useState("All");
  const [orderSearch, setOrderSearch] = useState("");
  const [orderStatusFilter, setOrderStatusFilter] = useState("All");

  // Modal State for "View More"
  const [selectedMedicine, setSelectedMedicine] = useState(null);

  const [form, setForm] = useState({
    name: "",
    category: "",
    quantity: "",
    price: "",
    expiry_date: "",
    description: "", 
    image_url: ""    
  });

  const [slTime, setSlTime] = useState("");

  const fetchMedicines = async () => {
    try {
      const res = await API.get("/pharmacy/medicines");
      setMedicines(res.data);
    } catch (err) {
      console.log("GET MEDICINES ERROR:", err);
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await API.get("/pharmacy/orders");
      if (res.data && res.data.length > 0) {
        setOrders(res.data);
      } else {
        throw new Error("No backend orders array returned");
      }
    } catch (err) {
      const fallbackData = JSON.parse(localStorage.getItem("db_orders")) || [];
      setOrders(fallbackData);
    }
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      await API.put(`/pharmacy/orders/${orderId}`, { status: newStatus });
      alert(`Order updated to: ${newStatus}`);
      fetchOrders();
    } catch (err) {
      const localOrders = JSON.parse(localStorage.getItem("db_orders")) || [];
      const alteredArray = localOrders.map(order => {
        if (String(order.id) === String(orderId)) {
          return { ...order, status: newStatus };
        }
        return order;
      });

      localStorage.setItem("db_orders", JSON.stringify(alteredArray));
      setOrders(alteredArray);
      alert(`Order updated dynamically to: "${newStatus}"`);
    }
  };

  useEffect(() => {
    fetchMedicines();
    fetchOrders();
    const poller = setInterval(fetchOrders, 4000);
    return () => clearInterval(poller);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlTime(
        new Date().toLocaleString("en-US", {
          timeZone: "Asia/Colombo"
        })
      );
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleAdd = async () => {
    if (!form.name || !form.price || !form.expiry_date) {
      alert("Fill required fields");
      return;
    }
    try {
      await API.post("/pharmacy/medicines", {
        ...form,
        quantity: Number(form.quantity),
        price: Number(form.price)
      });
      setForm({ name: "", category: "", quantity: "", price: "", expiry_date: "", description: "", image_url: "" });
      fetchMedicines();
    } catch (err) {
      console.log("POST ERROR:", err);
    }
  };

  const deleteMedicine = async (id) => {
    try {
      await API.delete(`/pharmacy/medicines/${id}`);
      fetchMedicines();
    } catch (err) {
      console.log("DELETE ERROR:", err);
    }
  };

  const isExpired = (date) => {
    if (!date) return false;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (typeof date === "string" && date.includes("-")) {
      const [year, month, day] = date.split("T")[0].split("-");
      const expiry = new Date(Number(year), Number(month) - 1, Number(day));
      return expiry < today;
    }

    const expiry = new Date(date);
    expiry.setHours(0, 0, 0, 0);
    return expiry < today;
  };

  const uniqueCategories = ["All", ...Array.from(new Set(medicines.map(m => m.category || "General")))];

  const filteredMedicines = medicines.filter(m => {
    const matchesSearch = m.name.toLowerCase().includes(invSearch.toLowerCase());
    const matchesCategory = invCategoryFilter === "All" || (m.category || "General") === invCategoryFilter;
    const expired = isExpired(m.expiry_date);
    const matchesStatus = invStatusFilter === "All" || 
      (invStatusFilter === "Expired" && expired) || 
      (invStatusFilter === "Valid" && !expired);
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const filteredOrders = orders.filter(o => {
    const matchesStatus = orderStatusFilter === "All" || o.status === orderStatusFilter;
    const matchesSearch = String(o.id).toLowerCase().includes(orderSearch.toLowerCase()) || 
                          String(o.patient_id).toLowerCase().includes(orderSearch.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const totalStockItems = filteredMedicines.reduce((acc, curr) => acc + Number(curr.quantity || 0), 0);
  const totalUniqueMedicines = filteredMedicines.length;
  const expiredCount = filteredMedicines.filter(m => isExpired(m.expiry_date)).length;
  const activeOrdersCount = filteredOrders.filter(o => o.status !== "Completed").length;

  const categoryCounts = filteredMedicines.reduce((acc, curr) => {
    const cat = curr.category || "General";
    acc[cat] = (acc[cat] || 0) + Number(curr.quantity || 0);
    return acc;
  }, {});

  const totalCategoryStock = Object.values(categoryCounts).reduce((a, b) => a + b, 0);
  const colorPalette = ["#0284c7", "#10b981", "#f59e0b", "#ef4444", "#6366f1", "#ec4899"];

  const downloadInventoryCSVReport = () => {
    if (filteredMedicines.length === 0) {
      alert("No inventory dataset available to download.");
      return;
    }

    const headers = ["Medicine ID", "Name", "Category", "Quantity", "Price Per Unit (LKR)", "Expiry Date", "Status Flag"];
    const rows = filteredMedicines.map(m => [
      m.id || "N/A",
      `"${m.name.replace(/"/g, '""')}"`,
      `"${(m.category || "General").replace(/"/g, '""')}"`,
      m.quantity,
      m.price,
      new Date(m.expiry_date).toLocaleDateString(),
      isExpired(m.expiry_date) ? "EXPIRED" : "VALID"
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const tempDownloadLink = document.createElement("a");
    tempDownloadLink.setAttribute("href", encodedUri);
    tempDownloadLink.setAttribute("download", `Pharmacy_Inventory_Report_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(tempDownloadLink);
    
    tempDownloadLink.click();
    document.body.removeChild(tempDownloadLink);
  };

  const InventoryPieChart = () => {
    let accumulatedPercentage = 0;
    return (
      <svg viewBox="0 0 36 36" style={{ width: "220px", height: "220px", transform: "rotate(-90deg)", borderRadius: "50%" }}>
        {totalCategoryStock === 0 ? (
          <circle cx="18" cy="18" r="15.915" fill="transparent" stroke="#e2e8f0" strokeWidth="4" />
        ) : (
          Object.keys(categoryCounts).map((category, index) => {
            const quantity = categoryCounts[category];
            const percentage = (quantity / totalCategoryStock) * 100;
            const strokeDashArray = `${percentage} ${100 - percentage}`;
            const strokeDashOffset = 100 - accumulatedPercentage;
            accumulatedPercentage += percentage;

            return (
              <circle
                key={category}
                cx="18" cy="18" r="15.915"
                fill="transparent"
                stroke={colorPalette[index % colorPalette.length]}
                strokeWidth="4"
                strokeDasharray={strokeDashArray}
                strokeDashoffset={strokeDashOffset}
              />
            );
          })
        )}
      </svg>
    );
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f1f5f9", fontFamily: "sans-serif", margin: 0 }}>
      
      {/* SIDEBAR NAVIGATION */}
      <div style={{ width: "260px", background: "#0f172a", color: "#fff", display: "flex", flexDirection: "column", padding: "20px 0", position: "fixed", top: 0, bottom: 0, left: 0, zIndex: 10 }}>
        <div style={{ padding: "0 24px 20px 24px", borderBottom: "1px solid #1e293b" }}>
          <h2 style={{ fontSize: "19px", margin: 0, display: "flex", alignItems: "center", gap: "10px" }}>💊 Pharmacy OS</h2>
          <span style={{ fontSize: "11px", color: "#94a3b8", display: "block", marginTop: "4px" }}>Management Console</span>
        </div>
        
        <nav style={{ flex: 1, padding: "24px 12px", display: "flex", flexDirection: "column", gap: "8px" }}>
          <button onClick={() => setActiveTab("dashboard")} style={{ display: "flex", alignItems: "center", width: "100%", padding: "12px 16px", background: activeTab === "dashboard" ? "#1e293b" : "transparent", color: activeTab === "dashboard" ? "#38bdf8" : "#94a3b8", border: "none", borderRadius: "6px", cursor: "pointer", textAlign: "left", fontSize: "14px", fontWeight: "600" }}>
            📊 Dashboard Reports
          </button>
          <button onClick={() => setActiveTab("orders")} style={{ display: "flex", alignItems: "center", width: "100%", padding: "12px 16px", background: activeTab === "orders" ? "#1e293b" : "transparent", color: activeTab === "orders" ? "#38bdf8" : "#94a3b8", border: "none", borderRadius: "6px", cursor: "pointer", textAlign: "left", fontSize: "14px", fontWeight: "600" }}>
            📋 Orders Center
          </button>
          <button onClick={() => setActiveTab("inventory")} style={{ display: "flex", alignItems: "center", width: "100%", padding: "12px 16px", background: activeTab === "inventory" ? "#1e293b" : "transparent", color: activeTab === "inventory" ? "#38bdf8" : "#94a3b8", border: "none", borderRadius: "6px", cursor: "pointer", textAlign: "left", fontSize: "14px", fontWeight: "600" }}>
            📦 Stock & Inventory
          </button>
        </nav>
      </div>

      {/* MAIN CONTENT AREA */}
      <div style={{ marginLeft: "260px", flex: 1, padding: "40px" }}>
        
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px" }}>
          <div>
            <h1 style={{ margin: 0, fontSize: "28px", color: "#0f172a", fontWeight: "700" }}>
              {activeTab === "dashboard" && "Inventory Reports & Analytics"}
              {activeTab === "orders" && "Customer Live Orders"}
              {activeTab === "inventory" && "Inventory Asset Master Data"}
            </h1>
            <p style={{ margin: "4px 0 0 0", color: "#64748b" }}>System Live Data Sync Time: {slTime || "Initializing..."}</p>
          </div>
        </div>

        {activeTab === "dashboard" && (
          <div style={{ display: "flex", gap: "12px", background: "#fff", padding: "16px 24px", borderRadius: "12px", border: "1px solid #e2e8f0", marginBottom: "24px", alignItems: "center", flexWrap: "wrap" }}>
            <span style={{ fontSize: "14px", fontWeight: "600", color: "#475569" }}>Filter Dashboard Metrics:</span>
            <input placeholder="Search Medicine..." value={invSearch} onChange={(e) => setInvSearch(e.target.value)} style={{ padding: "8px 12px", border: "1px solid #cbd5e1", borderRadius: "6px", fontSize: "13px" }} />
            <select value={invCategoryFilter} onChange={(e) => setInvCategoryFilter(e.target.value)} style={{ padding: "8px 12px", border: "1px solid #cbd5e1", borderRadius: "6px", fontSize: "13px", background: "#fff" }}>
              {uniqueCategories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
            <select value={invStatusFilter} onChange={(e) => setInvStatusFilter(e.target.value)} style={{ padding: "8px 12px", border: "1px solid #cbd5e1", borderRadius: "6px", fontSize: "13px", background: "#fff" }}>
              <option value="All">All Lifecycles</option>
              <option value="Valid">Valid Stock Only</option>
              <option value="Expired">Expired Stock Only</option>
            </select>
          </div>
        )}

        {/* DASHBOARD TAB */}
        {activeTab === "dashboard" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "20px", marginBottom: "40px" }}>
              <div style={{ background: "#fff", padding: "24px", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
                <span style={{ fontSize: "13px", fontWeight: "600", color: "#64748b" }}>TOTAL UNITS IN STOCK</span>
                <h2 style={{ fontSize: "36px", margin: "10px 0 0 0", color: "#0f172a" }}>{totalStockItems}</h2>
              </div>
              <div style={{ background: "#fff", padding: "24px", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
                <span style={{ fontSize: "13px", fontWeight: "600", color: "#64748b" }}>UNIQUE FORMULATIONS</span>
                <h2 style={{ fontSize: "36px", margin: "10px 0 0 0", color: "#0f172a" }}>{totalUniqueMedicines}</h2>
              </div>
              <div style={{ background: "#fff", padding: "24px", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
                <span style={{ fontSize: "13px", fontWeight: "600", color: "#64748b" }}>ACTIVE MATCHED ORDERS</span>
                <h2 style={{ fontSize: "36px", margin: "10px 0 0 0", color: "#3b82f6" }}>{activeOrdersCount}</h2>
              </div>
              <div style={{ background: "#fff", padding: "24px", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
                <span style={{ fontSize: "13px", fontWeight: "600", color: "#64748b" }}>EXPIRED MEDICINES FLAG</span>
                <h2 style={{ fontSize: "36px", margin: "10px 0 0 0", color: expiredCount > 0 ? "#ef4444" : "#10b981" }}>{expiredCount}</h2>
              </div>
            </div>

            <div style={{ background: "#fff", padding: "30px", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "30px", flexWrap: "wrap", gap: "15px" }}>
                <div>
                  <h2 style={{ margin: 0, fontSize: "18px", color: "#0f172a" }}>Stock Volume Distribution Breakdown</h2>
                </div>
                <button onClick={downloadInventoryCSVReport} style={{ background: "#0f172a", color: "#fff", border: "none", padding: "10px 18px", borderRadius: "6px", cursor: "pointer", fontWeight: "600", fontSize: "13px" }}>
                  📥 Download Filtered CSV Report
                </button>
              </div>
              
              <div style={{ display: "flex", gap: "60px", alignItems: "center", flexWrap: "wrap" }}>
                <InventoryPieChart />
                <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "12px", minWidth: "250px" }}>
                  {Object.keys(categoryCounts).map((category, index) => {
                    const qty = categoryCounts[category];
                    const pct = totalCategoryStock > 0 ? ((qty / totalCategoryStock) * 100).toFixed(1) : 0;
                    return (
                      <div key={category} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 12px", background: "#f8fafc", borderRadius: "6px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                          <span style={{ width: "12px", height: "12px", borderRadius: "50%", background: colorPalette[index % colorPalette.length], display: "inline-block" }} />
                          <span style={{ fontWeight: "600", fontSize: "14px", color: "#334155" }}>{category}</span>
                        </div>
                        <span style={{ fontSize: "14px", color: "#64748b" }}><strong>{qty} units</strong> ({pct}%)</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ORDERS TAB */}
        {activeTab === "orders" && (
          <div style={{ background: "#fff", padding: "24px", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
            <div style={{ display: "flex", gap: "12px", marginBottom: "20px", flexWrap: "wrap" }}>
              <input placeholder="Search Order Ref or Patient ID..." value={orderSearch} onChange={(e) => setOrderSearch(e.target.value)} style={{ padding: "8px 12px", border: "1px solid #cbd5e1", borderRadius: "6px", flex: "1 1 250px" }} />
              <select value={orderStatusFilter} onChange={(e) => setOrderStatusFilter(e.target.value)} style={{ padding: "8px 12px", border: "1px solid #cbd5e1", borderRadius: "6px", background: "#fff" }}>
                <option value="All">All Order Statuses</option>
                <option value="Processing Order">Processing Order</option>
                <option value="Out for Delivery">Out for Delivery</option>
                <option value="Ready for Pickup">Ready for Pickup</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            <table width="100%" cellPadding="12" style={{ borderCollapse: "collapse", textAlign: "left" }}>
              <thead>
                <tr style={{ borderBottom: "2px solid #e2e8f0", color: "#475569", fontSize: "14px" }}>
                  <th>Order Ref ID</th>
                  <th>Patient Link ID</th>
                  <th>Method</th>
                  <th>Total Value</th>
                  <th>Live Status State</th>
                  <th>Update Progress Actions</th>
                </tr>
              </thead>
              <tbody style={{ fontSize: "14px", color: "#334155" }}>
                {filteredOrders.map((o) => (
                  <tr key={o.id} style={{ borderBottom: "1px solid #f1f5f9" }}>
                    <td><strong>{String(o.id).startsWith("ORD-") ? o.id : `ORD-${o.id}`}</strong></td>
                    <td>{o.patient_id}</td>
                    <td>{o.delivery_method ? o.delivery_method.toUpperCase() : "PICKUP"}</td>
                    <td>Rs {o.total}</td>
                    <td style={{ color: o.status === "Completed" ? "#10b981" : "#3b82f6", fontWeight: "bold" }}>{o.status}</td>
                    <td>
                      <select value={o.status} onChange={(e) => updateOrderStatus(o.id, e.target.value)} style={{ padding: "6px 10px", borderRadius: "6px", border: "1px solid #cbd5e1" }}>
                        <option value="Processing Order">Processing Order</option>
                        <option value="Out for Delivery">Out for Delivery</option>
                        <option value="Ready for Pickup">Ready for Pickup</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* INVENTORY TAB */}
        {activeTab === "inventory" && (
          <div>
            <div style={{ background: "#fff", padding: "24px", borderRadius: "12px", border: "1px solid #e2e8f0", marginBottom: "30px" }}>
              <h3 style={{ margin: "0 0 16px 0", fontSize: "16px", color: "#0f172a" }}>Add Medicine Stock Asset</h3>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px", marginBottom: "12px" }}>
                <input placeholder="Name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={{ padding: "8px 12px", border: "1px solid #cbd5e1", borderRadius: "6px" }} />
                <input placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} style={{ padding: "8px 12px", border: "1px solid #cbd5e1", borderRadius: "6px" }} />
                <input type="number" placeholder="Quantity" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} style={{ padding: "8px 12px", border: "1px solid #cbd5e1", borderRadius: "6px" }} />
                <input type="number" placeholder="Price *" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} style={{ padding: "8px 12px", border: "1px solid #cbd5e1", borderRadius: "6px" }} />
                <input type="date" value={form.expiry_date} onChange={(e) => setForm({ ...form, expiry_date: e.target.value })} style={{ padding: "8px 12px", border: "1px solid #cbd5e1", borderRadius: "6px" }} />
                <input placeholder="Image URL" value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} style={{ padding: "8px 12px", border: "1px solid #cbd5e1", borderRadius: "6px" }} />
              </div>
              
              <div style={{ marginBottom: "12px" }}>
                <textarea 
                  placeholder="Detailed medicine notes, dosage instructions, description..." 
                  value={form.description} 
                  onChange={(e) => setForm({ ...form, description: e.target.value })} 
                  style={{ width: "100%", padding: "8px 12px", border: "1px solid #cbd5e1", borderRadius: "6px", minHeight: "60px", resize: "vertical" }} 
                />
              </div>

              <button onClick={handleAdd} style={{ cursor: "pointer", background: "#10b981", color: "white", border: "none", borderRadius: "6px", padding: "10px 20px", fontWeight: "600" }}>➕ Add Medicine to Database</button>
            </div>

            <div style={{ background: "#fff", padding: "24px", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
              <div style={{ display: "flex", gap: "12px", marginBottom: "20px", flexWrap: "wrap" }}>
                <input placeholder="Search name row data..." value={invSearch} onChange={(e) => setInvSearch(e.target.value)} style={{ padding: "8px 12px", border: "1px solid #cbd5e1", borderRadius: "6px", flex: "1 1 200px" }} />
                <select value={invCategoryFilter} onChange={(e) => setInvCategoryFilter(e.target.value)} style={{ padding: "8px 12px", border: "1px solid #cbd5e1", borderRadius: "6px", background: "#fff" }}>
                  {uniqueCategories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
                <select value={invStatusFilter} onChange={(e) => setInvStatusFilter(e.target.value)} style={{ padding: "8px 12px", border: "1px solid #cbd5e1", borderRadius: "6px", background: "#fff" }}>
                  <option value="All">All Lifecycles</option>
                  <option value="Valid">Valid Stock Only</option>
                  <option value="Expired">Expired Stock Only</option>
                </select>
              </div>

              <table width="100%" cellPadding="12" style={{ borderCollapse: "collapse", textAlign: "left" }}>
                <thead>
                  <tr style={{ borderBottom: "2px solid #e2e8f0", color: "#475569", fontSize: "14px" }}>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Qty</th>
                    <th>Price</th>
                    <th>Expiry</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody style={{ fontSize: "14px", color: "#334155" }}>
                  {filteredMedicines.map((m) => (
                    <tr key={m.id} style={{ borderBottom: "1px solid #f1f5f9" }}>
                      <td><strong>{m.name}</strong></td>
                      <td><span style={{ background: "#f1f5f9", padding: "4px 8px", borderRadius: "4px" }}>{m.category || "General"}</span></td>
                      <td>{m.quantity}</td>
                      <td>Rs {m.price}</td>
                      <td>{new Date(m.expiry_date).toLocaleDateString()}</td>
                      <td>
                        <span style={{ color: isExpired(m.expiry_date) ? "#ef4444" : "#10b981", fontWeight: "bold" }}>
                          {isExpired(m.expiry_date) ? "❌ Expired" : "✅ Valid"}
                        </span>
                      </td>
                      <td style={{ display: "flex", gap: "8px" }}>
                        <button onClick={() => setSelectedMedicine(m)} style={{ background: "#0284c7", color: "white", border: "none", borderRadius: "6px", cursor: "pointer", padding: "6px 12px", fontSize: "13px" }}>View More</button>
                        <button onClick={() => deleteMedicine(m.id)} style={{ background: "#ef4444", color: "white", border: "none", borderRadius: "6px", cursor: "pointer", padding: "6px 12px", fontSize: "13px" }}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </div>

      {/* VIEW MORE DETAILS MODAL */}
      {selectedMedicine && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 100 }}>
          <div style={{ background: "#fff", padding: "30px", borderRadius: "12px", width: "450px", maxWidth: "90%", maxHeight: "90vh", overflowY: "auto", boxShadow: "0 4px 12px rgba(0,0,0,0.15)" }}>
            <h2 style={{ margin: "0 0 16px 0", color: "#0f172a" }}>Medicine Full Details</h2>
            
            {selectedMedicine.image_url && (
              <img src={selectedMedicine.image_url} alt={selectedMedicine.name} style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "6px", marginBottom: "16px" }} />
            )}
            
            <p style={{ margin: "6px 0" }}><strong>ID:</strong> {selectedMedicine.id}</p>
            <p style={{ margin: "6px 0" }}><strong>Name:</strong> {selectedMedicine.name}</p>
            <p style={{ margin: "6px 0" }}><strong>Category:</strong> {selectedMedicine.category || "General"}</p>
            <p style={{ margin: "6px 0" }}><strong>Quantity:</strong> {selectedMedicine.quantity}</p>
            <p style={{ margin: "6px 0" }}><strong>Price:</strong> Rs {selectedMedicine.price}</p>
            <p style={{ margin: "6px 0" }}><strong>Expiry Date:</strong> {new Date(selectedMedicine.expiry_date).toLocaleDateString()}</p>
            {selectedMedicine.created_at && (
              <p style={{ margin: "6px 0" }}><strong>Created At:</strong> {new Date(selectedMedicine.created_at).toLocaleString()}</p>
            )}
            
            <div style={{ marginTop: "12px", background: "#f8fafc", padding: "12px", borderRadius: "6px", border: "1px solid #e2e8f0" }}>
              <strong>Description / Extra Notes:</strong>
              <p style={{ margin: "4px 0 0 0", color: "#475569", whiteSpace: "pre-wrap" }}>
                {selectedMedicine.description || selectedMedicine.details || selectedMedicine.notes || "No description provided."}
              </p>
            </div>

            <button onClick={() => setSelectedMedicine(null)} style={{ marginTop: "20px", width: "100%", background: "#0f172a", color: "#fff", border: "none", padding: "10px", borderRadius: "6px", cursor: "pointer", fontWeight: "600" }}>Close</button>
          </div>
        </div>
      )}

    </div>
  );
}