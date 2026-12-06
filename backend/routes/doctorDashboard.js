import express from "express";
import { getDoctorDashboard } from "../controllers/doctorDashboardController.js";

const router = express.Router();

router.get("/:doctor_name", getDoctorDashboard);

export default router;