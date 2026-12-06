import express from "express";
import bcrypt from "bcryptjs"; // Switched to pure JS package
import db from "../config/db.js";

const router = express.Router();

// POST: Add a new staff member
router.post("/add", async (req, res) => {
  const { full_name, email, password, role } = req.body;

  if (!full_name || !email || !password || !role) {
    return res.status(400).json({ error: "All fields are required" });
  }

  try {
    // 1. Check if email already exists in the system
    const [existingStaff] = await db.query("SELECT id FROM staff WHERE email = ?", [email]);
    if (existingStaff && existingStaff.length > 0) {
      return res.status(400).json({ error: "This email is already registered to another staff member." });
    }

    // 2. Hash password with pure JS compatibility package
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 3. Execute entry insertion into the table explicitly mapping columns
    await db.query(
      "INSERT INTO staff (full_name, email, password, role) VALUES (?, ?, ?, ?)",
      [full_name, email, hashedPassword, role]
    );

    return res.status(201).json({ message: "Staff member added successfully!" });
  } catch (error) {
    console.error("EXPLICIT STAFF INSERTION ERROR:", error);
    
    // Check for standard MySQL duplicate key code directly
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ error: "Email already exists." });
    }
    
    return res.status(500).json({ error: error.message || "Internal Database Server Error" });
  }
});

// GET: Fetch all staff members
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT id, full_name, email, role, created_at FROM staff ORDER BY created_at DESC"
    );
    res.status(200).json(rows);
  } catch (error) {
    console.error("FETCH STAFF ERROR:", error);
    res.status(500).json({ error: "Failed to fetch staff list" });
  }
});

// DELETE: Remove staff member
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await db.query("DELETE FROM staff WHERE id = ?", [id]);
    res.status(200).json({ message: "Staff member deleted successfully" });
  } catch (error) {
    console.error("DELETE STAFF ERROR:", error);
    res.status(500).json({ error: "Failed to delete staff member" });
  }
});

export default router;