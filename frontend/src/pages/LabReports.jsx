import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/api";

export default function LabReports() {
  const [allData, setAllData] = useState([]);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await axios.get(`${API}/doctor-vitals/lab-requests-all`);
        setAllData(res.data || []);
      } catch (err) { console.error(err); }
    };
    fetchAnalytics();
  }, []);

  const total = allData.length;
  const completedCount = allData.filter(r => r.status?.toLowerCase() === "completed").length;
  const pendingCount = allData.filter(r => r.status?.toLowerCase() === "pending").length;

  return (
    <div className="container mt-5">
      <h3>📊 Laboratory Analytical Summary</h3>
      <div className="row mt-4">
        <div className="col-md-4"><div className="card p-3 bg-primary text-white"><h5>Total Orders Issued</h5><h2>{total}</h2></div></div>
        <div className="col-md-4"><div className="card p-3 bg-success text-white"><h5>Successfully Completed</h5><h2>{completedCount}</h2></div></div>
        <div className="col-md-4"><div className="card p-3 bg-danger text-white"><h5>Awaiting Analysis (Pending)</h5><h2>{pendingCount}</h2></div></div>
      </div>
    </div>
  );
}