import express from "express";
import db from "../config/db.js";

const router = express.Router();

// GET APPOINTMENTS
router.get("/appointments/:doctorName", (req, res) => {
  const sql = `
    SELECT * FROM appointments
    WHERE doctor_name = ?
    ORDER BY appointment_date DESC
  `;

  db.query(sql, [req.params.doctorName], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// GET REPORTS
router.get("/reports/:doctorName", (req, res) => {
  const sql = `
    SELECT * FROM reports
    WHERE doctor_name = ?
    ORDER BY created_at DESC
  `;

  db.query(sql, [req.params.doctorName], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// ⭐ FIXED STATUS UPDATE API
router.put("/appointments/status/:id", (req, res) => {
  console.log("BODY:", req.body);   // ⭐ CHECK IF DATA ARRIVES
  console.log("ID:", req.params.id);

  const { status } = req.body;

  const sql = `
    UPDATE appointments 
    SET status = ? 
    WHERE id = ?
  `;

  db.query(sql, [status, req.params.id], (err, result) => {
    if (err) {
      console.log("DB ERROR:", err);
      return res.status(500).json(err);
    }

    console.log("UPDATED ROWS:", result.affectedRows);

    res.json({
      success: true,
      message: "Updated",
      affectedRows: result.affectedRows
    });
  });
});

export default router;