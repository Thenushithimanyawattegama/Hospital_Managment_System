import express from "express";
import db from "../config/db.js";
const router = express.Router();

// GET: Fetch all wards
router.get('/wards', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM wards');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET: Fetch unassigned patients
router.get('/wards/unassigned-patients', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT id, name FROM patients WHERE ward_id IS NULL OR ward_id = 0');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST: Create a new ward
router.post('/wards', async (req, res) => {
    const { ward_name, total_beds, occupied_beds } = req.body;
    try {
        await db.query('INSERT INTO wards (ward_name, total_beds, occupied_beds) VALUES (?, ?, ?)', 
        [ward_name, total_beds, occupied_beds]);
        res.status(201).json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST: Assign patient to ward
router.post('/wards/assign', async (req, res) => {
    const { patient_id, ward_id } = req.body;
    try {
        await db.query('UPDATE patients SET ward_id = ? WHERE id = ?', [ward_id, patient_id]);
        await db.query('UPDATE wards SET occupied_beds = occupied_beds + 1 WHERE id = ?', [ward_id]);
        res.status(200).json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET: Fetch all patients for the schedule dropdown
router.get('/patients', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT id, name FROM patients');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST: Save treatment schedule
router.post('/treatments', async (req, res) => {
    const { patient_name, treatment, schedule_time } = req.body;
    try {
        await db.query(
            'INSERT INTO treatment_schedules (patient_name, treatment, schedule_time, status) VALUES (?, ?, ?, ?)',
            [patient_name, treatment, schedule_time, 'Pending']
        );
        res.status(201).json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST: Assign patient to a specific bed
router.post('/wards/assign', async (req, res) => {
    const { patient_id, bed_id } = req.body; // ward_id වෙනුවට bed_id ගන්න
    try {
        // 1. ඇඳ රෝගියාට වෙන් කිරීම
        await db.query('UPDATE beds SET status = "Occupied", patient_id = ?, updated_at = NOW() WHERE id = ?', [patient_id, bed_id]);
        
        // 2. රෝගියාගේ වාට්ටු දත්ත යාවත්කාලීන කිරීම (optional)
        await db.query('UPDATE patients SET ward_id = (SELECT ward_id FROM beds WHERE id = ?) WHERE id = ?', [bed_id, patient_id]);
        
        res.status(200).json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// PUT: Discharge patient and free the bed
router.put('/wards/discharge', async (req, res) => {
    const { bed_id, patient_id } = req.body;
    try {
        // 1. ඇඳ නිදහස් කිරීම
        await db.query('UPDATE beds SET status = "Available", patient_id = NULL, updated_at = NOW() WHERE id = ?', [bed_id]);
        
        // 2. රෝගියාගේ තත්ත්වය යාවත්කාලීන කිරීම
        await db.query('UPDATE patients SET ward_id = NULL WHERE id = ?', [patient_id]);
        
        res.status(200).json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

export default router; // <--- THIS WAS THE MISSING PIECE