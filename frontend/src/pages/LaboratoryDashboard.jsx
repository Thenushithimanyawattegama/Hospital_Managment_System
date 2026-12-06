import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const API = "http://localhost:5000/api";

function LaboratoryDashboard() {
  const [pendingCount, setPendingCount] = useState(0);

  useEffect(() => {
    fetchActiveRequestsCount();
    
    // Optional: තත්පර 5කට වරක් ලැබ් කවුන්ට් එක Live Update වීමට අවශ්‍ය නම්
    const interval = setInterval(fetchActiveRequestsCount, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchActiveRequestsCount = async () => {
    try {
      // 🔧 Backend එකේ /api/doctor-vitals/lab-requests-all වෙතින් දත්ත ලබා ගැනීම
      const res = await axios.get(`${API}/doctor-vitals/lab-requests-all`);
      
      // 🔧 FIX: res.data එක Array එකක් බව තහවුරු කරගෙන filter කිරීම
      if (res.data && Array.isArray(res.data)) {
        const active = res.data.filter(req => req.status?.toLowerCase() === "pending");
        setPendingCount(active.length);
      } else {
        setPendingCount(0);
      }
    } catch (error) {
      console.error("Error fetching lab metrics:", error);
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">🔬 Laboratory Management System</h2>

      {/* Metrics Banner */}
      <div className="card mb-4 bg-light shadow-sm">
        <div className="card-body d-flex justify-content-between align-items-center">
          <div>
            <h5 className="card-title text-secondary mb-1">Queue Status</h5>
            <p className="card-text text-muted small mb-0">Live tracking of orders issued by the medical team.</p>
          </div>
          <span className={`badge ${pendingCount > 0 ? "bg-danger" : "bg-success"} fs-5 px-3 py-2`}>
            {pendingCount} Pending Tests
          </span>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="row mt-4 g-3">
        <div className="col-md-3">
          <Link className="btn btn-primary btn-lg w-100 py-3 shadow-sm" to="/add-lab">
            ➕ Add Lab Request
          </Link>
        </div>
        <div className="col-md-3">
          <Link className="btn btn-warning btn-lg w-100 py-3 shadow-sm text-dark position-relative" to="/lab-requests">
            📋 Lab Requests Queue
            {pendingCount > 0 && (
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                {pendingCount}
              </span>
            )}
          </Link>
        </div>
        <div className="col-md-3">
          <Link className="btn btn-success btn-lg w-100 py-3 shadow-sm" to="/lab-results">
            🧪 Completed Results
          </Link>
        </div>
        <div className="col-md-3">
          <Link className="btn btn-info btn-lg w-100 py-3 text-white shadow-sm" to="/lab-reports">
            📊 Analytical Reports
          </Link>
        </div>
      </div>
    </div>
  );
}

export default LaboratoryDashboard;