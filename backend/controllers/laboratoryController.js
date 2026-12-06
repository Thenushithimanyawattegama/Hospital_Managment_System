import db from "../config/db.js";

// 1. Get all patients (for populating request forms)
export const getPatients = async (req, res) => {
    try {
        const [results] = await db.query("SELECT id, name FROM patients");
        return res.status(200).json(results);
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
};

// 2. Create a new laboratory request
export const createRequest = async (req, res) => {
    try {
        const { patient_id, patient_name, doctor_name, test_name, status } = req.body;
        if (!patient_id || !test_name) {
            return res.status(400).json({ error: "Patient ID and Test Name are required!" });
        }
        
        const formatted_date = new Date().toISOString().slice(0, 19).replace('T', ' ');

        const query = `
            INSERT INTO laboratory_requests 
            (patient_id, patient_name, doctor_name, test_name, status, request_date) 
            VALUES (?, ?, ?, ?, ?, ?)
        `;
        const [result] = await db.query(query, [patient_id, patient_name, doctor_name, test_name, status || "Pending", formatted_date]);
        return res.status(201).json({ success: true, id: result.insertId });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

// 3. Get all requests (for the Lab Technician dashboard)
export const getRequests = async (req, res) => {
    try {
        const [results] = await db.query("SELECT * FROM laboratory_requests ORDER BY id DESC");
        return res.status(200).json(results);
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
};

// 4. Update request with laboratory result
export const addResult = async (req, res) => {
    try {
        // Backend now expects 'id' as per the fix
        const { id, result, status } = req.body; 
        
        if (!id || !result) {
            return res.status(400).json({ error: "Request ID and Result are required!" });
        }

        const query = "UPDATE laboratory_requests SET result = ?, status = ? WHERE id = ?";
        await db.query(query, [result, status || 'Completed', id]);

        return res.status(200).json({ success: true, message: "Result saved successfully!" });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
};

// 5. Get analytical reports (for admin/doctor dashboard summaries)
export const getReports = async (req, res) => {
    try {
        const query = `
            SELECT test_name, COUNT(*) as count,
            SUM(CASE WHEN status = 'Completed' THEN 1 ELSE 0 END) as completed_count,
            SUM(CASE WHEN status = 'Pending' THEN 1 ELSE 0 END) as pending_count
            FROM laboratory_requests 
            GROUP BY test_name
        `;
        const [results] = await db.query(query);
        return res.status(200).json(results);
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
};

// 6. Get requests filtered by patient (for Patient Dashboard)
export const getPatientRequests = async (req, res) => {
    try {
        const { patientId } = req.params;
        const [results] = await db.query("SELECT * FROM laboratory_requests WHERE patient_id = ? ORDER BY id DESC", [patientId]);
        return res.status(200).json(results);
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
};

// Placeholder for doctors
export const getDoctors = async (req, res) => { return res.json([]); };