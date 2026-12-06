import express from "express";
import {
    getPatients,
    getDoctors,
    createRequest,
    getRequests, // 👈 දැනටමත් ඇති සියලුම රික්වෙස්ට් ගන්නා function එක
    addResult,
    getReports
} from "../controllers/laboratoryController.js";

const router = express.Router();

router.get("/patients", getPatients);
router.get("/doctors", getDoctors);
router.post("/requests", createRequest);

// 🔧 FIX: LaboratoryDashboard එකෙන් දත්ත ඉල්ලන URL එකට ගැලපෙන ලෙස මෙය ඇතුළත් කරන්න
router.get("/lab-requests-all", getRequests); 

router.get("/requests", getRequests);
router.post("/results", addResult);
router.get("/reports", getReports);

export default router;