import db from "../config/db.js";

export const doctorLogin = (req, res) => {
  const { email, password } = req.body;

  const sql = "SELECT * FROM doctor_register WHERE email = ?";

  db.query(sql, [email], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.length === 0) {
      return res.status(404).json({ message: "Doctor not found ❌" });
    }

    const doctor = result[0];

    // password check
    if (doctor.password !== password) {
      return res.status(401).json({ message: "Invalid password ❌" });
    }

    res.json({
      message: "Login success ✅",
      doctor: {
        id: doctor.id,
        name: doctor.full_name,
        email: doctor.email,
      },
    });
  });z
};