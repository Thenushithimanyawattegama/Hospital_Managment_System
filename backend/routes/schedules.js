import express from "express";
import db from "../config/db.js";

const router = express.Router();

router.get("/", (req, res) => {
  db.query(
    `SELECT c.*, p.name
     FROM care_schedules c
     JOIN patients p ON p.id=c.patient_id`,
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result);
    }
  );
});

router.post("/", (req, res) => {
  const { patient_id, task, scheduled_time } = req.body;

  db.query(
    `INSERT INTO care_schedules
    (patient_id,task,scheduled_time)
    VALUES(?,?,?)`,
    [patient_id, task, scheduled_time],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Schedule Added" });
    }
  );
});

export default router;