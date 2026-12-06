import db from "../config/db.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

/* ================= REGISTER ================= */
export const registerDoctor = async (req, res) => {
  const {
    user_id,
    full_name,
    email,
    password,
    mobile_number,
    address,
    education,
    experience
  } = req.body;

  if (!req.files?.image || !req.files?.cv) {
    return res.status(400).json({ message: "Files not received ❌" });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const image = req.files.image[0].filename;
    const cv = req.files.cv[0].filename;

    const sql = `
      INSERT INTO doctor_register
      (user_id, full_name, email, password, mobile_number, address, education, experience, image, cv, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')
    `;

    db.query(
      sql,
      [
        user_id,
        full_name,
        email,
        hashedPassword,
        mobile_number,
        address,
        education,
        experience,
        image,
        cv
      ],
      (err) => {
        if (err) {
          console.log(err);
          return res.status(500).json({ message: "DB error ❌" });
        }

        res.json({
          message: "Registered successfully. Wait for admin approval ⏳"
        });
      }
    );
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error ❌" });
  }
};

/* ================= LOGIN ================= */
export const loginDoctor = (req, res) => {
  const { email, password } = req.body;

  const sql = "SELECT * FROM doctor_register WHERE email = ?";

  db.query(sql, [email], async (err, results) => {
    if (err) return res.status(500).json({ message: "DB error ❌" });

    if (results.length === 0) {
      return res.status(404).json({ message: "Doctor not found ❌" });
    }

    const doctor = results[0];

    const dbPassword = (doctor.password || "").toString();
    const inputPassword = (password || "").toString();

    let isMatch = false;

    try {
      if (dbPassword.startsWith("$2")) {
        isMatch = await bcrypt.compare(inputPassword, dbPassword);
      } else {
        isMatch = inputPassword === dbPassword;
      }
    } catch (e) {
      return res.status(500).json({ message: "bcrypt error ❌" });
    }

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid password ❌"
      });
    }

    if (doctor.status !== "approved") {
      return res.status(403).json({
        message: "Waiting for admin approval ⏳"
      });
    }

    const token = jwt.sign(
      { id: doctor.id, email: doctor.email },
      "secretkey",
      { expiresIn: "1d" }
    );

    return res.json({
      message: "LOGIN SUCCESS ✅",
      token,
      doctor // ✅ contains full_name
    });
  });
};