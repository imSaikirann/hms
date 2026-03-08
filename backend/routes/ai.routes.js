import express from "express";
import { medicalChat } from "../controller/ai.controller.js";

const router = express.Router();

router.post("/medical-chat", medicalChat);

export default router;