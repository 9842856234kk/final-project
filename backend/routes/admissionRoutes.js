// backend/routes/admission.js
import express from "express";
import { AdmissionModel } from "../models/AdmissionModel.js";

const router = express.Router();


// ================= GET ALL ADMISSIONS =================
router.get("/", async (req, res) => {
  const { class: cls, section } = req.query;

  let filter = {};
  if (cls) filter.class = cls;
  if (section) filter.section = section;

  const students = await AdmissionModel.find(filter);
  res.json(students);
});
// ================= CREATE ADMISSION =================
router.post("/", async (req, res) => {
  try {
    const admission = new AdmissionModel(req.body);
    await admission.save();
    res.status(201).json({ message: "✅ Admission created", admission });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "❌ Failed to create admission" });
  }
});

// ================= UPDATE ADMISSION =================
router.put("/:id", async (req, res) => {
  try {
    const updated = await AdmissionModel.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true },
    );
    res.json({ message: "✅ Admission updated", updated });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "❌ Failed to update admission" });
  }
});

// ================= DELETE ADMISSION =================
router.delete("/:id", async (req, res) => {
  try {
    await AdmissionModel.findByIdAndDelete(req.params.id);
    res.json({ message: "✅ Admission deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "❌ Failed to delete admission" });
  }
});

export default router;
