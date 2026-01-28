import express from "express";
import multer from "multer";
import fs from "fs";
import * as pdf from "pdf-parse";
import Tesseract from "tesseract.js";
import Holiday from "../models/Holiday.model.js";

const router = express.Router();

// Multer storage (permanent)
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/holidays/");
  },
  filename: (req, file, cb) => {
    const ext = file.originalname.split(".").pop();
    cb(null, `${req.body.locationId}_${req.body.year}.${ext}`);
  }
});
const upload = multer({ storage });

// Upload holiday PDF (Admin only)
router.post("/upload",  upload.single("file"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    const filePath = req.file.path;
    let text = "";

    // Try pdf-parse first (text PDF)
    const data = await pdf(fs.readFileSync(filePath));
    if (data.text && data.text.trim().length > 0) {
      text = data.text;
    } else {
      // If pdf-parse fails, use Tesseract.js (image PDF)
      const { data: ocrData } = await Tesseract.recognize(filePath, 'eng');
      text = ocrData.text;
    }

    // TODO: parse text to extract dates + holiday names
    // Placeholder regex parser (adjust based on PDF format)
    // Example format: "2026-01-26 Republic Day"
    const holidayLines = text.split("\n").filter(line => line.trim().length > 0);
    const extractedHolidays = [];
    holidayLines.forEach(line => {
      const match = line.match(/(\d{4}-\d{2}-\d{2})\s+(.+)/);
      if (match) {
        extractedHolidays.push({ date: match[1], name: match[2], isOptional: false });
      }
    });

    // Save in MongoDB
    await Holiday.findOneAndUpdate(
      { locationId: req.body.locationId, year: req.body.year },
      { holidays: extractedHolidays, pdfFile: filePath },
      { upsert: true }
    );

    res.json({ message: "PDF parsed successfully", holidays: extractedHolidays });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to parse PDF" });
  }
});

export default router;
