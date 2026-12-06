import express from "express";
import {
  createEmergency,
  assignBed
} from "../controllers/emergencyController.js";

const router = express.Router();

router.post("/", createEmergency);
router.put("/assign", assignBed);

export default router;