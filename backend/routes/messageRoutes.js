import express from "express";
import db from "../config/db.js";

const router = express.Router();

// ================= SEND MESSAGE =================
router.post("/send", (req, res) => {
  const { patient_id, doctor_id, message } = req.body;

  const sql = `
    INSERT INTO messages (patient_id, doctor_id, message, created_at)
    VALUES (?, ?, ?, NOW())
  `;

  db.query(sql, [patient_id, doctor_id, message], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ success: true });
  });
});

// ================= GET PATIENT MESSAGES =================
router.get("/patient/:id", (req, res) => {
  const sql = `
    SELECT * FROM messages
    WHERE patient_id = ?
    ORDER BY created_at ASC
  `;

  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// ================= GET DOCTOR MESSAGES =================
router.get("/doctor/:id", (req, res) => {
  const sql = `
    SELECT * FROM messages
    WHERE doctor_id = ?
    ORDER BY created_at ASC
  `;

  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

export default router;