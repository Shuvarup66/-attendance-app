import express from "express";
import { calculateAttendance } from "../controllers/attendanceController.js";

const router = express.Router();

router.post("/calculate", calculateAttendance);

export default router;
