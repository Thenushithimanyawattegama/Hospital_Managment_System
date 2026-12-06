import express from "express";
import db from "../config/db.js";

const router = express.Router();

// =====================================================
// GET ALL VITALS
// =====================================================
router.get("/", async (req, res) => {
  const sql = `
    SELECT
      v.*,
      p.name
    FROM vitals v
    JOIN patients p
      ON p.id = v.patient_id
    ORDER BY v.id DESC
  `;

  try {
    // Promise client නිසා callback වෙනුවට [rows] ලෙස ඩේටා ලබා ගනී
    const [result] = await db.query(sql);
    res.json(result);
  } catch (err) {
    console.error("Error fetching vitals:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// =====================================================
// ADD VITAL
// =====================================================
router.post("/", async (req, res) => {
  const {
    patient_id,
    temperature,
    blood_pressure,
    pulse,
    oxygen_level,
  } = req.body;

  const sql = `
    INSERT INTO vitals
    (
      patient_id,
      temperature,
      blood_pressure,
      pulse,
      oxygen_level
    )
    VALUES (?, ?, ?, ?, ?)
  `;

  try {
    // await භාවිතයෙන් query එක ධාවනය කිරීම
    await db.query(sql, [
      patient_id,
      temperature,
      blood_pressure,
      pulse,
      oxygen_level,
    ]);

    res.json({
      success: true,
      message: "Vital Saved",
    });
  } catch (err) {
    console.error("Error saving vital:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;