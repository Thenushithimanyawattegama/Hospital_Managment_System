import db from "../config/db.js";

// Create emergency admission
export const createEmergency = (req, res) => {
  const { patient_name, severity } = req.body;

  db.query(
    "INSERT INTO emergency_admissions (patient_name, severity) VALUES (?,?)",
    [patient_name, severity],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Emergency case added" });
    }
  );
};

// Assign bed to emergency patient
export const assignBed = (req, res) => {
  const { emergency_id, bed_id } = req.body;

  db.query(
    "UPDATE emergency_admissions SET assigned_bed_id=?, status='admitted' WHERE id=?",
    [bed_id, emergency_id]
  );

  db.query(
    "UPDATE beds SET status='occupied' WHERE id=?",
    [bed_id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Bed assigned successfully" });
    }
  );
};