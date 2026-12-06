import express from "express";
import bcrypt from "bcryptjs";
import db from "../config/db.js";
import multer from "multer";
import path from "path";

const router = express.Router();

// =====================================================
// MULTER FILE UPLOAD CONFIGURATION
// =====================================================
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); 
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });

// =====================================================
// DOCTOR REGISTER
// POST /api/doctors/register
// =====================================================
router.post(
  "/register",
  upload.fields([{ name: "image", maxCount: 1 }, { name: "cv", maxCount: 1 }]),
  async (req, res) => {
    try {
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

      // Extract uploaded file paths if they exist
     // Extract ONLY the filename instead of the full path
const imagePath = req.files && req.files["image"] ? req.files["image"][0].filename : null;
const cvPath = req.files && req.files["cv"] ? req.files["cv"][0].filename : null;

      // Simple validation
      if (!user_id || !full_name || !email || !password) {
        return res.status(400).json({ message: "Required fields are missing ❌" });
      }

      // Check if email already exists
      const [existingUser] = await db.query(
        "SELECT id FROM doctor_register WHERE email = ?",
        [email]
      );

      if (existingUser.length > 0) {
        return res.status(400).json({ message: "Email already registered ❌" });
      }

      // Hash the password
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);

      // Insert into doctor_register table
      await db.query(
        `INSERT INTO doctor_register 
        (user_id, full_name, email, password, mobile_number, address, education, experience, image, cv, status) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          user_id,
          full_name,
          email,
          hashedPassword,
          mobile_number,
          address,
          education,
          experience,
          imagePath,
          cvPath,
          "pending" 
        ]
      );

      res.status(201).json({
        success: true,
        message: "Registration successful! Waiting for admin approval. 🚀"
      });

    } catch (error) {
      console.error("Registration error:", error);
      res.status(500).json({
        message: "Server Error during registration",
        error: error.message
      });
    }
  }
);

// =====================================================
// DOCTOR LOGIN
// POST /api/doctors/login
// =====================================================
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    // Get doctor from doctor_register table
    const [rows] = await db.query(
      `SELECT id, user_id, full_name, email, password, mobile_number, education, experience, address, image, specialty, specialization, status
       FROM doctor_register WHERE email=?`,
      [email]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "Doctor account not found" });
    }

    const doctor = rows[0];

    // Check approval status
    if (doctor.status !== "approved" && doctor.status !== "Approved") {
      return res.status(403).json({ message: "Doctor account waiting for admin approval" });
    }

    // Password check
    let passwordMatch = false;
    try {
      passwordMatch = await bcrypt.compare(password, doctor.password);
    } catch(error) {
      passwordMatch = false;
    }

    if (!passwordMatch) {
      passwordMatch = password === doctor.password;
    }

    if (!passwordMatch) {
      return res.status(401).json({ message: "Invalid password" });
    }

    res.json({
      success: true,
      message: "Doctor Login Successful",
      token: "doctor-token",
      doctor: {
        id: doctor.id,
        user_id: doctor.user_id,
        full_name: doctor.full_name,
        email: doctor.email,
        mobile_number: doctor.mobile_number,
        education: doctor.education,
        experience: doctor.experience,
        specialty: doctor.specialty,
        specialization: doctor.specialization
      }
    });
  } catch(error) {
    console.log(error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
});

// =====================================================
// GET DOCTOR APPOINTMENTS
// GET /api/doctors/appointments/:doctorName
// =====================================================
router.get("/appointments/:doctorName", async (req, res) => {
  try {
    const doctorName = req.params.doctorName;
    const [rows] = await db.query(
      `SELECT * FROM appointments WHERE doctor_name=? ORDER BY created_at DESC`,
      [doctorName]
    );
    res.json(rows);
  } catch(error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
});

// =====================================================
// UPDATE APPOINTMENT STATUS
// PUT /api/doctors/appointments/status/:id
// =====================================================
router.put("/appointments/status/:id", async (req, res) => {
  try {
    const { status } = req.body;
    await db.query(
      `UPDATE appointments SET status=? WHERE id=?`,
      [status, req.params.id]
    );
    res.json({ success: true, message: "Appointment status updated" });
  } catch(error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
});

// =====================================================
// GET DOCTOR REPORTS
// GET /api/doctors/reports/:doctorName
// =====================================================
router.get("/reports/:doctorName", async (req, res) => {
  try {
    const doctorName = req.params.doctorName;
    const [rows] = await db.query(
      `SELECT * FROM reports WHERE doctor_name=? ORDER BY created_at DESC`,
      [doctorName]
    );
    res.json(rows);
  } catch(error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
});

// 🚨 CRITICAL FIX: Export the router so server.js can find it!
export default router;