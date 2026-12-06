import express from "express";

import {
    getPendingDoctors,
    getApprovedDoctors,
    approveDoctor,
    rejectDoctor

} from "../controllers/adminController.js";


const router = express.Router();



router.get(
    "/pending-doctors",
    getPendingDoctors
);


router.get(
    "/approved-doctors",
    getApprovedDoctors
);



router.put(
    "/approve-doctor/:id",
    approveDoctor
);



router.put(
    "/reject-doctor/:id",
    rejectDoctor
);



export default router;