import express from "express";
import db from "../config/db.js";

const router = express.Router();

// ✅ SEND MESSAGE
router.post("/send", (req, res) => {
  const { patient_id, doctor_name, message } = req.body;

  console.log("REQ BODY:", req.body); // DEBUG IMPORTANT

  if (!patient_id || !doctor_name || !message) {
    return res.status(400).json({
      error: "Missing fields (patient_id, doctor_name, message)",
    });
  }

  const sql = `
    INSERT INTO messages (patient_id, doctor_name, message, created_at)
    VALUES (?, ?, ?, NOW())
  `;

  db.query(sql, [patient_id, doctor_name, message], (err, result) => {
    if (err) {
      console.log("DB ERROR:", err);
      return res.status(500).json({ error: "DB insert failed" });
    }

    res.json({ success: true, id: result.insertId });
  });
});

// ✅ GET MESSAGES
router.get("/patient/:id", (req, res) => {
  const sql = `
    SELECT * FROM messages 
    WHERE patient_id = ?
    ORDER BY created_at DESC
  `;

  db.query(sql, [req.params.id], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err });
    }

    res.json(result);
  });
});

export default router;