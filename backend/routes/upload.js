import express from "express";
import multer from "multer";
import db from "../config/db.js";

const router = express.Router();

// storage
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + ".pdf");
  },
});

const upload = multer({ storage });

// ✅ upload report
router.post("/", upload.single("file"), (req, res) => {
  const { patient_id, doctor_id } = req.body;

  if (!req.file) return res.status(400).json("No file");

  const fileName = req.file.filename;

  const sql = `
    INSERT INTO reports (patient_id, doctor_id, file_name)
    VALUES (?, ?, ?)
  `;

  db.query(sql, [patient_id, doctor_id, fileName], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Uploaded" });
  });
});

export default router;