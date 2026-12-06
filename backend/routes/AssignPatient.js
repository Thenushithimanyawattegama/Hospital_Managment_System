import React, { useState, useEffect } from "react";
import axios from "axios";

const AssignPatient = () => {
  const [patients, setPatients] = useState([]);
  const [wards, setWards] = useState([]);
  const [formData, setFormData] = useState({ patient_id: "", ward_id: "" });

  // Load initial data
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [pRes, wRes] = await Promise.all([
        axios.get("http://localhost:5000/api/wards/unassigned-patients"), // Adjust your URL
        axios.get("http://localhost:5000/api/wards")
      ]);
      setPatients(pRes.data);
      setWards(wRes.data);
    } catch (err) {
      console.error("Error fetching data:", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/wards/assign", formData);
      alert(res.data.message);
      setFormData({ patient_id: "", ward_id: "" }); // Reset form
      fetchData(); // Refresh lists
    } catch (err) {
      alert("Error assigning patient: " + (err.response?.data?.error || err.message));
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Assign Patient</h3>
      <select 
        value={formData.patient_id} 
        onChange={(e) => setFormData({...formData, patient_id: e.target.value})}
        required
      >
        <option value="">Select Patient</option>
        {patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
      </select>

      <select 
        value={formData.ward_id} 
        onChange={(e) => setFormData({...formData, ward_id: e.target.value})}
        required
      >
        <option value="">Select Ward</option>
        {wards.map(w => <option key={w.id} value={w.id}>{w.ward_name} ({w.occupied_beds}/{w.total_beds})</option>)}
      </select>
      
      <button type="submit">Assign to Ward</button>
    </form>
  );
};

export default AssignPatient;