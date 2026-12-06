import express from "express";
import db from "../config/db.js"; // Ensure the path and .js extension match your setup

const router = express.Router();

// GET: Fetch current CMS content
router.get("/content", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT home_title, home_subtitle, about_who_we_are, about_mission, about_vision FROM cms_content LIMIT 1"
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "No CMS content found." });
    }

    res.status(200).json(rows[0]);
  } catch (error) {
    console.error("Error fetching CMS content:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// PUT: Update CMS content
router.put("/update", async (req, res) => {
  const { 
    home_title, 
    home_subtitle, 
    about_who_we_are, 
    about_mission, 
    about_vision 
  } = req.body;

  try {
    const [result] = await db.query(
      `UPDATE cms_content 
       SET home_title = ?, 
           home_subtitle = ?, 
           about_who_we_are = ?, 
           about_mission = ?, 
           about_vision = ?
       LIMIT 1`,
      [home_title, home_subtitle, about_who_we_are, about_mission, about_vision]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Content update failed." });
    }

    res.status(200).json({ message: "CMS Content updated successfully!" });
  } catch (error) {
    console.error("Error updating CMS content:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// CHANGE THIS LINE: Use export default instead of module.exports
export default router;