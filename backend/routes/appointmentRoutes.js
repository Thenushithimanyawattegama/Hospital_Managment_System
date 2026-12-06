import express from "express";
import db from "../config/db.js";

const router = express.Router();

// GET doctor appointments
router.get("/:doctor_id", (req, res) => {
  const doctor_id = req.params.doctor_id;

  const sql = `
    SELECT * FROM appointments
    WHERE doctor_id = ?
    ORDER BY appointment_date DESC, appointment_time DESC
  `;

  db.query(sql, [doctor_id], (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

export default router;