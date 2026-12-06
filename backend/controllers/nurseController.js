// nurseController.js
const db = require('./db');

// --- Patient Vitals ---
exports.getVitals = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM patient_vitals ORDER BY recorded_at DESC');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.addVital = async (req, res) => {
  const { patient_name, blood_pressure, heart_rate, temperature } = req.body;
  try {
    await db.query(
      'INSERT INTO patient_vitals (patient_name, blood_pressure, heart_rate, temperature) VALUES (?, ?, ?, ?)',
      [patient_name, blood_pressure, heart_rate, temperature]
    );
    res.status(201).json({ message: 'Vitals recorded successfully!' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// --- Wards ---
exports.getWards = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM wards');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// --- Treatment Schedules ---
exports.getSchedules = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM treatment_schedules ORDER BY schedule_time ASC');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateScheduleStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body; // 'Pending' or 'Completed'
  try {
    await db.query('UPDATE treatment_schedules SET status = ? WHERE id = ?', [status, id]);
    res.json({ message: 'Schedule updated successfully!' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};