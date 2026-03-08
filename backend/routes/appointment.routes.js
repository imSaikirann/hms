import express from "express";
import { authMiddleware } from "../middleware/auth.middleware.js";
import {
  createAppointment,
  getAppointments
} from "../controller/appointment.controller.js";

const router = express.Router();

router.post("/", authMiddleware, createAppointment);
router.get("/", authMiddleware, getAppointments);

export default router;