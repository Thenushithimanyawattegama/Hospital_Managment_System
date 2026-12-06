import express from "express";
import db from "../config/db.js";
import multer from "multer";

const router = express.Router();

/* ================= MULTER CONFIG ================= */

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

/* ================= PATIENTS ================= */

// Get all patients
router.get("/", (req, res) => {
  db.query("SELECT * FROM patients", (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({
        success: false,
        message: "Database Error",
      });
    }

    res.json(result);
  });
});

// Add patient (FIXED)
router.post("/", (req, res) => {
  const { name, email, password } = req.body;

  const sql = `
    INSERT INTO patients (name, email, password)
    VALUES (?, ?, ?)
  `;

  db.query(sql, [name, email, password], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({
        success: false,
        message: "Insert Failed",
      });
    }

    res.json({
      success: true,
      message: "Patient Added Successfully",
      id: result.insertId,
    });
  });
});

/* ================= GET SINGLE PATIENT ================= */

router.get("/:id", (req, res) => {
  db.query(
    "SELECT * FROM patients WHERE id = ?",
    [req.params.id],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Database Error",
        });
      }

      res.json(result[0] || null);
    }
  );
});

/* ================= APPOINTMENTS ================= */

// Get appointments by user id
router.get("/appointments/:id", (req, res) => {
  db.query(
    "SELECT * FROM appointments WHERE user_id = ?",
    [req.params.id],
    (err, result) => {
      if (err) {
        console.log(err);
        return res.status(500).json({
          success: false,
          message: "Database Error",
        });
      }

      res.json(result);
    }
  );
});

/* ================= DOCTORS ================= */

// Get all doctors
router.get("/doctors", (req, res) => {
  db.query("SELECT * FROM doctors", (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({
        success: false,
        message: "Database Error",
      });
    }

    res.json(result);
  });
});

/* ================= REPORTS ================= */

// Upload report
router.post("/upload-report", upload.single("file"), (req, res) => {
  const { user_id, doctor_name } = req.body;

  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: "No file uploaded",
    });
  }

  const sql = `
    INSERT INTO reports (user_id, doctor_name, file)
    VALUES (?, ?, ?)
  `;

  db.query(sql, [user_id, doctor_name, req.file.filename], (err) => {
    if (err) {
      console.log(err);
      return res.status(500).json({
        success: false,
        message: "Upload Failed",
      });
    }

    res.json({
      success: true,
      message: "Report Uploaded Successfully",
    });
  });
});

export default router;