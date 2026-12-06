import express from "express";
import {
  getBeds,
  updateBed,
  getAvailableBeds
} from "../controllers/bedController.js";

const router = express.Router();

router.get("/", getBeds);
router.get("/available", getAvailableBeds);
router.put("/:id", updateBed);

export default router;