import express from "express";
import db from "../config/db.js"; // Ensure this matches your database connection file path

const router = express.Router();

// =========================================================================
// ========================= 2. WARDS MANAGEMENT ==========================
// =========================================================================

// 🟢 GET all wards from database
router.get("/", (req, res) => {
  const query = "SELECT * FROM wards";
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json(results);
  });
});

// 🟢 GET unassigned patients from database
router.get("/unassigned-patients", (req, res) => {
  // Checks for patients who don't have a ward assigned yet
  const query = "SELECT id, name FROM patients WHERE ward_id IS NULL OR ward_id = 0";
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json(results);
  });
});

// 🟢 POST: Save new ward into database table (This fixes your "Not Saving" issue)
router.post("/", (req, res) => {
  const { ward_name, total_beds, occupied_beds } = req.body;

  if (!ward_name || total_beds === undefined) {
    return res.status(400).json({ success: false, message: "Missing required fields." });
  }

  const query = "INSERT INTO wards (ward_name, total_beds, occupied_beds) VALUES (?, ?, ?)";
  const params = [
    ward_name, 
    parseInt(total_beds, 10), 
    parseInt(occupied_beds, 10) || 0
  ];

  db.query(query, params, (err, result) => {
    if (err) {
      console.error("Database Save Error:", err.message);
      return res.status(500).json({ success: false, error: err.message });
    }
    
    // Explicitly sending success: true and message for frontend popups
    res.status(201).json({ 
      success: true, 
      message: "Success: New ward saved successfully!", 
      id: result.insertId 
    });
  });
});

// 🟢 POST: Assign a patient to a ward in database
router.post("/assign", (req, res) => {
  const { patient_id, ward_id } = req.body;

  db.beginTransaction((err) => {
    if (err) return res.status(500).json({ error: err.message });

    const updatePatient = "UPDATE patients SET ward_id = ? WHERE id = ?";
    db.query(updatePatient, [ward_id, patient_id], (err) => {
      if (err) return db.rollback(() => res.status(500).json({ error: err.message }));

      const updateWard = "UPDATE wards SET occupied_beds = occupied_beds + 1 WHERE id = ?";
      db.query(updateWard, [ward_id], (err) => {
        if (err) return db.rollback(() => res.status(500).json({ error: err.message }));

        db.commit((err) => {
          if (err) return db.rollback(() => res.status(500).json({ error: err.message }));
          res.status(200).json({ success: true, message: "Patient assigned successfully." });
        });
      });
    });
  });
});

// 🟢 PUT: Update specific ward occupancy numbers directly
router.put("/:id", (req, res) => {
  const { occupied_beds } = req.body;
  const { id } = req.params;

  const query = "UPDATE wards SET occupied_beds = ? WHERE id = ?";
  db.query(query, [occupied_beds, id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json({ success: true, message: "Ward occupancy updated successfully" });
  });
});


// =========================================================================
// ======================= 3. TREATMENT SCHEDULES =========================
// =========================================================================

router.get("/treatments", (req, res) => {
  const query = "SELECT * FROM treatment_schedules ORDER BY schedule_time ASC";
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

router.post("/treatments", (req, res) => {
  const { patient_name, treatment, schedule_time } = req.body;
  const query = `INSERT INTO treatment_schedules (patient_name, treatment, schedule_time, status) VALUES (?, ?, ?, 'Pending')`;
  db.query(query, [patient_name, treatment, schedule_time], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Treatment scheduled successfully", id: result.insertId });
  });
});

router.put("/treatments/:id", (req, res) => {
  const { status } = req.body;
  const query = "UPDATE treatment_schedules SET status = ? WHERE id = ?";
  db.query(query, [status, req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: `Treatment marked as ${status}` });
  });
});

export default router;