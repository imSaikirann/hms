import express from "express";
import { uploadScan, getPatientScans } from "../controller/scan.controller.js";

const router = express.Router();

router.post("/", uploadScan);
router.get("/:id", getPatientScans);

export default router;