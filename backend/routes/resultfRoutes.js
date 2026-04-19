import express from "express";
import { AdmissionModel } from "../models/AdmissionModel.js";
import Result from "../models/Result.js";

const router = express.Router();

/* ================= GET STUDENTS BY CLASS & SECTION ================= */
router.get("/students", async (req, res) => {
  try {
    const { class: cls, section } = req.query;

    if (!cls || !section) {
      return res.status(400).json({ message: "Class and Section required" });
    }

    const students = await AdmissionModel.find({
      class: cls.trim(),
      section: section.trim(),
    }).select("_id fullName");

    res.json({ data: students });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});
/* ================= SEARCH RESULT ================= */

router.get("/search", async (req, res) => {
  try {
    const { class: cls, section, term, studentId } = req.query;

    if (!cls || !section || !term || !studentId) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const result = await Result.find({
      class: cls.trim(),
      section: section.trim(),
      term: term.trim(),
      studentId: studentId.trim(),
    });

    if (!result || result.length === 0) {
      return res.status(404).json({ message: "Result not found" });
    }

    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
