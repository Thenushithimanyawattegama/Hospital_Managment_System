import db from "../config/db.js";

// ===============================
// GET PENDING DOCTORS
// ===============================
export const getPendingDoctors = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        id,
        full_name,
        email,
        education,
        experience,
        cv,
        image,
        mobile_number,
        address,
        specialty,
        specialization,
        status
      FROM doctor_register
      WHERE status = 'pending'
    `);

    res.status(200).json(rows);
  } catch (error) {
    res.status(500).json({
      message: "Cannot load pending doctors",
      error: error.message,
    });
  }
};

// ===============================
// GET APPROVED DOCTORS
// ===============================
export const getApprovedDoctors = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT *
      FROM doctor_register
      WHERE status = 'approved'
    `);

    res.json(rows);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ===============================
// APPROVE DOCTOR
// ===============================
export const approveDoctor = async (req, res) => {
  try {
    const { id } = req.params;

    await db.query(
      `
      UPDATE doctor_register
      SET status = 'approved'
      WHERE id = ?
      `,
      [id]
    );

    res.json({
      message: "Doctor Approved",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ===============================
// REJECT DOCTOR
// ===============================
export const rejectDoctor = async (req, res) => {
  try {
    const { id } = req.params;

    await db.query(
      `
      UPDATE doctor_register
      SET status = 'rejected'
      WHERE id = ?
      `,
      [id]
    );

    res.json({
      message: "Doctor Rejected",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ===============================
// GET ALL PATIENTS  
// ===============================
export const getPatients = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT *
      FROM patients
      ORDER BY id DESC
    `);

    res.json(rows);
  } catch (error) {
    res.status(500).json({
      message: "Cannot load patients",
      error: error.message,
    });
  }
};

// ===============================
// GET ALL DOCTORS (OPTIONAL)
// ===============================
export const getDoctors = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT *
      FROM doctor_register
      ORDER BY id DESC
    `);

    res.json(rows);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};