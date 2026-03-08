import express from "express";
import { createBed, getAvailableBeds, getBeds } from "../controller/bed.controller.js";

const router = express.Router();

router.post("/", createBed);
router.get("/", getBeds);


router.get("/available",getAvailableBeds)

export default router;