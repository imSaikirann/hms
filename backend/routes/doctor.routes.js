import express from "express";
import { getDoctorAppointments, getDoctors, updateAppointmentStatus } from "../controller/doctor.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/", getDoctors);

router.get("/appointments", authMiddleware, getDoctorAppointments);

router.put("/appointments/:id", updateAppointmentStatus);
export default router;