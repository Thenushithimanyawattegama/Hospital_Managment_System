import { useEffect, useState } from "react";
import API from "../services/api";

export default function PatientUploadReport() {
  const [doctors, setDoctors] = useState([]);
  const [doctorName, setDoctorName] = useState("");
  const [file, setFile] = useState(null);

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  // LOAD DOCTORS
  useEffect(() => {
    const loadDoctors = async () => {
      try {
        const res = await API.get("/reports/doctors");
        setDoctors(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    loadDoctors();
  }, []);

  // UPLOAD REPORT
  const handleUpload = async () => {
    if (!doctorName || !file) {
      alert("Select doctor and file");
      return;
    }

    const formData = new FormData();
    formData.append("user_id", user.id);
    formData.append("doctor_name", doctorName);
    formData.append("file", file);

    try {
      await API.post("/reports/upload", formData);
      alert("Report uploaded successfully ✅");
    } catch (err) {
      console.log(err);
      alert("Upload failed ❌");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Upload Medical Report</h2>

      {/* DOCTOR SELECT */}
      <select onChange={(e) => setDoctorName(e.target.value)}>
        <option value="">Select Doctor</option>
        {doctors.map((d) => (
          <option key={d.id} value={d.full_name}>
            {d.full_name}
          </option>
        ))}
      </select>

      <br /><br />

      {/* FILE */}
      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <br /><br />

      <button onClick={handleUpload}>
        Upload Report
      </button>
    </div>
  );
}