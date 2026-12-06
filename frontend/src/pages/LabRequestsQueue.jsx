import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/api";

export default function LabRequestsQueue() {
  const [queue, setQueue] = useState([]);
  const [resultInputs, setResultInputs] = useState({});
  const [selectedPatient, setSelectedPatient] = useState("All");

  useEffect(() => { fetchQueue(); }, []);

  const fetchQueue = async () => {
    try {
      const res = await axios.get(`${API}/doctor-vitals/lab-requests-all`);
      const pendingTests = res.data.filter(req => req.status?.toLowerCase() === "pending");
      setQueue(pendingTests);
    } catch (err) { console.error(err); }
  };

  // Get unique patient names for the dropdown
  const uniquePatients = ["All", ...new Set(queue.map(req => req.patient_name))];

  // Filtered list based on dropdown selection
  const filteredQueue = selectedPatient === "All" 
    ? queue 
    : queue.filter(req => req.patient_name === selectedPatient);

  const handleResultSubmit = async (id) => {
    const text = resultInputs[id];
    if (!text) return alert("කරුණාකර Result එක ඇතුලත් කරන්න!");

    try {
      await axios.post(`${API}/doctor-vitals/results`, { id, result: text });
      alert("🧪 Result එක සාර්ථකව යාවත්කාලීන කරන ලදී!");
      fetchQueue();
    } catch (err) { alert("Result update කිරීමට අපොහොසත් විය."); }
  };

  return (
    <div className="container mt-5">
      <h3>📋 Incoming Lab Requests Queue (Pending)</h3>

      {/* Filter Dropdown */}
      <div className="mb-4">
        <label className="form-label">Filter by Patient:</label>
        <select 
          className="form-select w-25" 
          value={selectedPatient} 
          onChange={(e) => setSelectedPatient(e.target.value)}
        >
          {uniquePatients.map(name => (
            <option key={name} value={name}>{name}</option>
          ))}
        </select>
      </div>

      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr>
            <th>ID</th><th>Patient Details</th><th>Test Prescribed</th><th>Requested By</th><th>Date</th><th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredQueue.length === 0 ? (
            <tr><td colSpan="6" className="text-center">No pending requests found.</td></tr>
          ) : (
            filteredQueue.map(req => (
              <tr key={req.id}>
                <td>#{req.id}</td>
                <td><strong>{req.patient_name}</strong> (ID: {req.patient_id})</td>
                <td><span className="badge bg-info">{req.test_name}</span></td>
                <td>Dr. {req.doctor_name}</td>
                <td>{req.request_date}</td>
                <td>
                  <div className="d-flex gap-2">
                    <input 
                      type="text" 
                      className="form-control form-control-sm" 
                      placeholder="Enter findings..."
                      onChange={(e) => setResultInputs({...resultInputs, [req.id]: e.target.value})}
                    />
                    <button className="btn btn-sm btn-success" onClick={() => handleResultSubmit(req.id)}>Submit</button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}