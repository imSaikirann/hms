import express from "express";
import { addDoctor, admitPatient, getAdminDashboard, getDoctors } from "../controller/adminController.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

 
const router = express.Router();



router.get("/dashboard", authMiddleware, getAdminDashboard)


router.get("/doctors", getDoctors);
router.post("/doctors", addDoctor);

router.post("/admit-patient",admitPatient);



export default router;