import db from "../config/db.js";

export const getDoctorDashboard = (req, res) => {
  const doctorName = req.params.doctor_name;

  console.log("Doctor:", doctorName);

  const query = `
    SELECT 
      a.id,
      a.patient_id,
      a.doctor_name,
      a.appointment_date,
      a.appointment_time,
      a.status,
      r.file_name

    FROM appointments a
    LEFT JOIN reports r 
      ON a.patient_id = r.patient_id

    WHERE a.doctor_name = ?
    ORDER BY a.appointment_date DESC
  `;

  db.query(query, [doctorName], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json(err);
    }

    console.log("DATA:", result);

    res.json(result);
  });
};