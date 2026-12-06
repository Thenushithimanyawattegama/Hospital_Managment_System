import db from "../config/db.js";

export const getDashboard = async (req, res) => {
  try {
    const doctorId = req.user.id;

    const [appointments] = await db.query(
      "SELECT * FROM appointments WHERE doctor_id = ?",
      [doctorId]
    );

    const [reports] = await db.query(
      "SELECT * FROM reports WHERE doctor_id = ?",
      [doctorId]
    );

    res.json({ appointments, reports });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};