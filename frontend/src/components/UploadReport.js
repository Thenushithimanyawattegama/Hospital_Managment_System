import { useEffect, useState } from "react";
import API from "../services/api";

export default function UploadReport({ user }) {
  const [doctors, setDoctors] = useState([]);
  const [doctorId, setDoctorId] = useState("");
  const [file, setFile] = useState(null);

  // ✅ LOAD DOCTORS
  useEffect(() => {
    const loadDoctors = async () => {
      try {
        const res = await API.get("/reports/doctors");
        console.log("DOCTORS:", res.data);
        setDoctors(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    loadDoctors();
  }, []);

  // ✅ UPLOAD
  const handleUpload = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("patient_id", user.id);
    formData.append("doctor_id", doctorId);
    formData.append("file", file);

    try {
      await API.post("/reports/upload", formData);
      alert("Uploaded successfully");
    } catch (err) {
      console.log(err);
      alert("Upload failed");
    }
  };

  return (
    <div>
      <h3>Upload Report</h3>

      <form onSubmit={handleUpload}>
        {/* DOCTOR SELECT */}
        <select value={doctorId} onChange={(e) => setDoctorId(e.target.value)}>
          <option value="">Select Doctor</option>

          {doctors.map((d) => (
            <option key={d.id} value={d.id}>
              {d.full_name}
            </option>
          ))}
        </select>

        <br /><br />

        {/* FILE */}
        <input type="file" onChange={(e) => setFile(e.target.files[0])} />

        <br /><br />

        <button type="submit">Upload</button>
      </form>
    </div>
  );
}