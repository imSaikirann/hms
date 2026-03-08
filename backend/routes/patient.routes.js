import express from "express";
import {
  createPatient,
  getPatients,
  assignBed,
  getPatientDashboard,
  registerPatient
} from "../controller/patient.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/", createPatient);
router.get("/", getPatients);
router.post("/register", registerPatient);
router.post("/assign-bed", assignBed);
router.get("/dashboard", authMiddleware, getPatientDashboard);

export default router;