import { useState } from "react";
import { createEmergency } from "../api/emergencyApi";

export default function EmergencyDashboard() {
  const [form, setForm] = useState({
    patient_name: "",
    severity: "low"
  });

  const handleSubmit = async () => {
    await createEmergency(form);
    alert("Emergency Added");
  };

  return (
    <div>
      <h2>Emergency Admission</h2>

      <input
        placeholder="Patient Name"
        onChange={(e) =>
          setForm({ ...form, patient_name: e.target.value })
        }
      />

      <select
        onChange={(e) =>
          setForm({ ...form, severity: e.target.value })
        }
      >
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
        <option value="critical">Critical</option>
      </select>

      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}