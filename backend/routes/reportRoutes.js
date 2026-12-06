const express = require("express");
const router = express.Router();
const multer = require("multer");

const {
  uploadReport,
  getReports
} = require("../controllers/reportController");

// FILE STORAGE CONFIG
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + "-" + file.originalname;
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });

// UPLOAD REPORT
router.post("/upload", upload.single("file"), uploadReport);

// GET REPORTS BY ID (patient or report id depending on your logic)
router.get("/:id", getReports);

module.exports = router;