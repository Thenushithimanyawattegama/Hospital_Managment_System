import express from "express";
import multer from "multer";
import path from "path";
import db from "../config/db.js"; // Note: Added .js extension which ESM usually expects

const router = express.Router();

// ================= MULTER CONFIGURATION =================
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); // Ensure an "uploads" folder exists in your project root
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname));
  },
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|pdf/;
  const extName = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimeType = allowedTypes.test(file.mimetype);

  if (extName && mimeType) {
    return cb(null, true);
  } else {
    cb(new Error("Only images (jpeg, jpg, png) and PDFs are allowed!"));
  }
};

const upload = multer({ 
  storage: storage,
  fileFilter: fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB Limit
});

// ================= ROUTES =================

/**
 * @route   POST /api/reports/upload
 * @desc    Patient uploads a new medical report for a specific doctor
 */
router.post("/upload", upload.single("report"), async (req, res) => {
  try {
    const { patient_id, doctor_id, doctor_name } = req.body;
    
    if (!req.file) {
      return res.status(400).json({ message: "Please upload a file." });
    }

    const file_name = req.file.filename;

    const query = `
      INSERT INTO reports (patient_id, doctor_id, doctor_name, file_name, created_at) 
      VALUES (?, ?, ?, ?, NOW())
    `;

    await db.query(query, [patient_id, doctor_id, doctor_name, file_name]);

    return res.status(201).json({ 
      success: true, 
      message: "Report uploaded successfully!", 
      file_name 
    });
  } catch (error) {
    console.error("Upload Error:", error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
});

/**
 * @route   GET /api/reports/patient/:patientId
 * @desc    Fetch all reports uploaded by a specific patient
 */
router.get("/patient/:patientId", async (req, res) => {
  try {
    const { patientId } = req.params;
    const query = "SELECT * FROM reports WHERE patient_id = ? ORDER BY created_at DESC";
    const [rows] = await db.query(query, [patientId]);
    return res.json(rows);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Failed to fetch patient reports" });
  }
});

/**
 * @route   GET /api/doctors/reports/:doctorId
 * @desc    Fetch all reports explicitly assigned to a doctor by ID
 */
router.get("/doctors/reports/:doctorId", async (req, res) => {
  try {
    const { doctorId } = req.params;
    const query = "SELECT * FROM reports WHERE doctor_id = ? ORDER BY created_at DESC";
    const [rows] = await db.query(query, [doctorId]);
    return res.json(rows);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Failed to fetch doctor reports" });
  }
});

// Fix: Export default for ES modules
export default router;