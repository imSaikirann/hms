import express from "express";
import { createWard, getWards } from "../controller/ward.controller.js";

const router = express.Router();

router.post("/", createWard);
router.get("/", getWards);

export default router;