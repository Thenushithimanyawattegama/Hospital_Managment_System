import express from "express";

import {

bookAppointment,
getPatientAppointments,
updateAppointmentStatus

} from "../controllers/appointmentController.js";

const router = express.Router();

router.post("/book", bookAppointment);

router.get("/patient/:id", getPatientAppointments);

router.put("/status/:id", updateAppointmentStatus);

export default router;