import db from "../config/db.js";
import { sendAppointmentSMS } from "../services/smsService.js";
import { sendAppointmentEmail } from "../services/emailService.js";

// =======================================
// Book Appointment
// =======================================
export const bookAppointment = async (req, res) => {
  const {
    patient_id,
    doctor_id,
    doctor_name,
    appointment_date,
    appointment_time,
    patient_name,
    patient_email,
    patient_phone,
  } = req.body;

  try {
    // 1. Insert appointment into the Database
    const sql = `
      INSERT INTO appointments (
        patient_id, doctor_id, doctor_name, appointment_date, 
        appointment_time, patient_name, patient_email, patient_phone
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    await db.query(sql, [
      patient_id,
      doctor_id,
      doctor_name,
      appointment_date,
      appointment_time,
      patient_name,
      patient_email,
      patient_phone,
    ]);

    // 2. Fire notifications in parallel after successful database write
    // Using try/catch blocks within or catching errors ensures notification issues don't crash the request
    try {
      await Promise.all([
        sendAppointmentEmail(patient_email, patient_name, doctor_name, appointment_date, appointment_time),
        sendAppointmentSMS(patient_phone, doctor_name, appointment_date, appointment_time),
      ]);
    } catch (notificationError) {
      // Log the notification error, but the DB transaction succeeded, so we still let the user know
      console.error("Notification delivery failed:", notificationError);
    }

    return res.status(201).json({
      success: true,
      message: "Appointment booked successfully; confirmation alerts triggered.",
    });

  } catch (err) {
    console.error("Booking database error:", err);
    return res.status(500).json({
      success: false,
      message: "Failed to process appointment booking.",
      error: err.message,
    });
  }
};

// =======================================
// Get Patient Appointments
// =======================================
export const getPatientAppointments = async (req, res) => {
  try {
    const patientId = req.params.id;

    const [rows] = await db.query(
      `
      SELECT *
      FROM appointments
      WHERE patient_id=?
      ORDER BY appointment_date DESC
      `,
      [patientId]
    );

    return res.json(rows);
  } catch (err) {
    console.error("Error fetching appointments:", err);
    return res.status(500).json({ success: false, error: err.message });
  }
};

// =======================================
// Update Status
// =======================================
export const updateAppointmentStatus = async (req, res) => {
  try {
    const id = req.params.id;
    const { status } = req.body;

    await db.query(
      `
      UPDATE appointments
      SET status=?
      WHERE id=?
      `,
      [status, id]
    );

    return res.json({
      success: true,
      message: "Status Updated",
    });
  } catch (err) {
    console.error("Error updating status:", err);
    return res.status(500).json({ success: false, error: err.message });
  }
};