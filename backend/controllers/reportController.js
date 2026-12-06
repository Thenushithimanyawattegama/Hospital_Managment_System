import db from "../config/db.js";

export const uploadReport = (req, res) => {
  const { patient_id, doctor_name } = req.body;

  if (!req.file) {
    return res.status(400).json({ message: "File missing ❌" });
  }

  const file_name = req.file.filename;

  const sql = `
    INSERT INTO reports (patient_id, doctor_name, file_name)
    VALUES (?, ?, ?)
  `;

  db.query(sql, [patient_id, doctor_name, file_name], (err) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ message: "DB error ❌" });
    }

    res.json({ message: "Upload success ✅" });
  });
};

export const getReportsByPatient = (req, res) => {
  const { patient_id } = req.params;

  db.query(
    "SELECT * FROM reports WHERE patient_id = ?",
    [patient_id],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result);
    }
  );
};