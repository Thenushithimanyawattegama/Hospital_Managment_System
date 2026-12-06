import express from "express";
import db from "../config/db.js";

const router = express.Router();

// =========================================================================
// 1. GET ALL PATIENTS FOR DROPDOWN
//    GET /api/doctor-vitals/patients
// =========================================================================
router.get("/patients", async (req, res) => {
  try {
    const [rows] = await db.query(
      `
      SELECT 
        id,
        name
      FROM patients
      ORDER BY name ASC
      `
    );
    res.json(rows);
  } catch (error) {
    console.log("PATIENT LOAD ERROR:", error);
    res.status(500).json({ message: "Server Error" });
  }
});

// =========================================================================
// 2. GET PATIENT VITALS HISTORY BY PATIENT ID
//    GET /api/doctor-vitals/vitals/:id
// =========================================================================
router.get("/vitals/:id", async (req, res) => {
  try {
    const patientId = req.params.id;

    const [rows] = await db.query(
      `
      SELECT *
      FROM vitals
      WHERE patient_id = ?
      ORDER BY id DESC
      `,
      [patientId]
    );

    res.json(rows);
  } catch (error) {
    console.log("VITAL LOAD ERROR:", error);
    res.status(500).json({ message: "Server Error" });
  }
});

// =========================================================================
// 3. GET LABORATORY REQUESTS & RESULTS BY DOCTOR NAME
//    GET /api/doctor-vitals/lab-requests/:doctorName
// =========================================================================
router.get("/lab-requests/:doctorName", async (req, res) => {
  try {
    const doctorName = req.params.doctorName;

    const [rows] = await db.query(
      `
      SELECT 
        id,
        patient_id,
        patient_name,
        test_name,
        doctor_name,
        status,
        DATE_FORMAT(request_date, '%Y-%m-%d %H:%i:%s') AS formatted_date,
        result
      FROM laboratory_requests
      WHERE doctor_name = ?
      ORDER BY request_date DESC
      `,
      [doctorName]
    );

    res.json(rows);
  } catch (error) {
    console.log("LAB REQUESTS LOAD ERROR:", error);
    res.status(500).json({ message: "Server Error" });
  }
});

// =========================================================================
// 4. GET ALL PENDING DOCTOR VITALS REQUESTS
//    GET /api/doctor-vitals/requests
// =========================================================================
router.get("/requests", async (req, res) => {
  try {
    const [rows] = await db.query(
      `
      SELECT 
        id,
        patient_id,
        patient_name,
        doctor_name,
        req_blood_pressure,
        req_heart_rate,
        req_temperature,
        status
      FROM vitals_requests
      WHERE status = 'Pending'
      ORDER BY id DESC
      `
    );
    res.json(rows);
  } catch (error) {
    console.error("GET REQUESTS ERROR:", error);
    res.status(500).json({ message: "Server Error" });
  }
});

// =========================================================================
// 5. UPDATE REQUEST STATUS (Completed / Cancelled)
//    PUT /api/doctor-vitals/status/:id
// =========================================================================
router.put("/status/:id", async (req, res) => {
  try {
    const requestId = req.params.id;
    const { status } = req.body;

    await db.query(
      `
      UPDATE vitals_requests 
      SET status = ? 
      WHERE id = ?
      `,
      [status || "Completed", requestId]
    );

    res.json({ success: true, message: "Status updated successfully" });
  } catch (error) {
    console.error("STATUS UPDATE ERROR:", error);
    res.status(500).json({ message: "Server Error" });
  }
});

// =========================================================================
// 6. POST A NEW VITALS REQUEST FROM DOCTOR
//    POST /api/doctor-vitals/vitals-request
// =========================================================================
router.post("/vitals-request", async (req, res) => {
  const { 
    patient_id, 
    patient_name, 
    doctor_name, 
    req_blood_pressure, 
    req_heart_rate, 
    req_temperature, 
    status 
  } = req.body;

  const query = `
    INSERT INTO vitals_requests 
    (patient_id, patient_name, doctor_name, req_blood_pressure, req_heart_rate, req_temperature, status, created_at) 
    VALUES (?, ?, ?, ?, ?, ?, ?, NOW())
  `;

  try {
    const [result] = await db.query(query, [
      patient_id, 
      patient_name, 
      doctor_name, 
      req_blood_pressure ? 1 : 0, 
      req_heart_rate ? 1 : 0, 
      req_temperature ? 1 : 0, 
      status || "Pending"
    ]);
    res.status(201).json({ success: true, message: "Vitals request created", id: result.insertId });
  } catch (error) {
    console.error("Database Error:", error);
    res.status(500).json({ success: false, message: "Database insertion failed" });
  }
});

export default router;