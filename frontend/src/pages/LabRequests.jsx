import React, { useState, useEffect } from "react";
import { addRequest } from "../services/laboratoryService";
import axios from "axios";

export default function AddLabRequest() {
  const [labRequests, setLabRequests] = useState([]); // All data from DB
  const [form, setForm] = useState({
    patient_id: "",
    patient_name: "",
    test_name: "",
    doctor_name: ""
  });

  // Fetch data on load to populate dropdowns
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/doctor-vitals/lab-requests-all");
        setLabRequests(res.data);
      } catch (err) {
        console.error("Error fetching data:", err);
      }
    };
    fetchData();
  }, []);

  // Handle selection change
  const handleSelectChange = (e) => {
    const selectedId = e.target.value;
    const selectedData = labRequests.find((item) => String(item.patient_id) === selectedId);

    if (selectedData) {
      setForm({
        patient_id: selectedData.patient_id,
        patient_name: selectedData.patient_name,
        test_name: selectedData.test_name,
        doctor_name: selectedData.doctor_name,
      });
    } else {
      setForm({ patient_id: "", patient_name: "", test_name: "", doctor_name: "" });
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    await addRequest(form);
    alert("Request Added");
  };

  return (
    <div className="container mt-4">
      <h2>Add Lab Request</h2>

      <form onSubmit={submit}>
        <label>Select Patient from Existing Requests:</label>
        <select className="form-control mb-3" onChange={handleSelectChange}>
          <option value="">-- Choose a Patient --</option>
          {labRequests.map((item, index) => (
            <option key={index} value={item.patient_id}>
              {item.patient_name} (Test: {item.test_name})
            </option>
          ))}
        </select>

        <div className="mb-2">
          <label>Patient Name:</label>
          <input className="form-control" value={form.patient_name} readOnly />
        </div>

        <div className="mb-2">
          <label>Test Name:</label>
          <input className="form-control" value={form.test_name} readOnly />
        </div>

        <div className="mb-2">
          <label>Doctor Name:</label>
          <input className="form-control" value={form.doctor_name} readOnly />
        </div>

        <button type="submit" className="btn btn-primary">Save Request</button>
      </form>
    </div>
  );
}