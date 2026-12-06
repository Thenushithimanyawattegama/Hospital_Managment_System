import express from "express";
import db from "../config/db.js"; // Adjust based on your db configuration import path

const router = express.Router();

// 1. Save a new contact message (Public route used by Contact.jsx)
router.post("/contact", async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;
    
    if (!name || !email || !message) {
      return res.status(400).json({ error: "Please fill in all required fields." });
    }

    const query = "INSERT INTO contact_messages (name, email, phone, message) VALUES (?, ?, ?, ?)";
    await db.query(query, [name, email, phone || null, message]);
    
    res.status(201).json({ success: true, message: "Message sent successfully!" });
  } catch (error) {
    console.error("Error saving contact message:", error);
    res.status(500).json({ error: "Failed to send message" });
  }
});

// 2. Fetch all contact messages (Admin route used by AdminDashboard.jsx)
router.get("/admin/contact-messages", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM contact_messages ORDER BY created_at DESC");
    res.json(rows);
  } catch (error) {
    console.error("Error fetching contact messages:", error);
    res.status(500).json({ error: "Failed to fetch messages" });
  }
});

// 3. Delete a contact message (Admin route used by AdminDashboard.jsx)
router.delete("/admin/contact-messages/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await db.query("DELETE FROM contact_messages WHERE id = ?", [id]);
    res.json({ success: true, message: "Message deleted successfully" });
  } catch (error) {
    console.error("Error deleting contact message:", error);
    res.status(500).json({ error: "Failed to delete message" });
  }
});

// Ensure it is exported as default
export default router;