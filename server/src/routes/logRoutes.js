import express from "express";
import { addLog, getMetrics, getUserLogs } from "../controllers/logController.js";
const router = express.Router();

router.post("/", addLog);
router.get("/metrics/:userId", getMetrics);
router.get("/userlogs/:userId", getUserLogs);

export default router;
