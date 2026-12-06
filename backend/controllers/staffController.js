import db from "../config/db.js";
import bcrypt from "bcryptjs";

// ================= GET STAFF =================

export const getStaff = async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT id, full_name, email, role FROM staff ORDER BY id DESC"
    );

    res.json(rows);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
};

// ================= ADD STAFF =================

export const addStaff = async (req, res) => {
  try {
    const { full_name, email, password, role } = req.body;

    if (!full_name || !email || !password || !role) {
      return res.status(400).json({
        message: "All fields required",
      });
    }

    const [exists] = await db.query(
      "SELECT * FROM staff WHERE email=?",
      [email]
    );

    if (exists.length > 0) {
      return res.status(400).json({
        message: "Email already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await db.query(
      `INSERT INTO staff
      (full_name,email,password,role)
      VALUES (?,?,?,?)`,
      [full_name, email, hashedPassword, role]
    );

    res.json({
      success: true,
      message: "Staff Added Successfully",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
};

// ================= DELETE STAFF =================

export const deleteStaff = async (req, res) => {
  try {
    await db.query(
      "DELETE FROM staff WHERE id=?",
      [req.params.id]
    );

    res.json({
      success: true,
      message: "Staff Deleted",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
};