import express from "express";

import {
    addSlot,
    getDoctorSlots
} from "../controllers/slotController.js";


const router=express.Router();



router.post(
    "/add-slot",
    addSlot
);



router.get(
    "/doctor-slots/:id",
    getDoctorSlots
);



export default router;