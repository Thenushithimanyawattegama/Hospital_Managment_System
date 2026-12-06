const express = require("express");
const router = express.Router();
const db = require("../config/db"); // Your SQL/DB configuration

// ==========================================
// 🧪 LAB REQUESTS ENDPOINTS
// ==========================================

// GET: Fetch all lab requests (Used by both Doctor & Lab Dashboards)
router.get("/lab-requests-all", (req, res) => {
    const query = "SELECT * FROM lab_requests ORDER BY id DESC";
    db.query(query, (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

// PUT: Update Lab Request with results (The "Publish" function)
router.put("/requests/:id", (req, res) => {
    const { id } = req.params;
    const { result, status } = req.body;
    
    const sql = "UPDATE lab_requests SET result = ?, status = ? WHERE id = ?";
    db.query(sql, [result, status, id], (err, resultData) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ message: "Success" });
    });
});


// ==========================================
// 🩺 VITALS REQUESTS WORKFLOW ENDPOINTS (NEW)
// ==========================================

// Express router route setup inside your backend doctor-vitals file:
router.post('/vitals-request', (req, res) => {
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

  db.query(query, [patient_id, patient_name, doctor_name, req_blood_pressure, req_heart_rate, req_temperature, status || 'Pending'], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Failed to store vitals request entry" });
    }
    res.status(201).json({ message: "Vitals request successfully dispatched", requestId: result.insertId });
  });
});

// 2. GET: Nurse fetches all PENDING vitals requests requested by doctors
router.get("/pending-requests", (req, res) => {
    const query = "SELECT * FROM vitals_requests WHERE status = 'Pending' ORDER BY id DESC";
    db.query(query, (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

// 3. GET: Doctor retrieves their history of vitals requests
router.get("/vitals-requests", (req, res) => {
    const { doctor_name } = req.query;
    const query = "SELECT * FROM vitals_requests WHERE doctor_name = ? ORDER BY id DESC";
    db.query(query, [doctor_name], (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

// 4. PUT: Update vitals request status (Used by Nurse when saving the vitals values)
router.put("/vitals-request-status/:id", (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    
    const query = "UPDATE vitals_requests SET status = ? WHERE id = ?";
    db.query(query, [status, id], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Vitals status updated successfully" });
    });
});

module.exports = router;