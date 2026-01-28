import express from "express";
import cors from "cors";

import holidayRoutes from "./routes/holiday.routes.js";

import attendanceRoutes from "./routes/attendanceRoutes.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/holidays", holidayRoutes); 
app.use("/api/attendance", attendanceRoutes); // Admin holiday upload
// Health check
app.get("/health", (req, res) => {
  res.json({ status: "OK" });
});

export default app;
