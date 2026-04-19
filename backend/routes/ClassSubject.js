import express from "express";
import ClassModel from "../models/Class.js";

const router = express.Router();

// ================= GET ALL =================
router.get("/", async (req, res) => {
  try {
    const data = await ClassModel.find();
    res.json({ data });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ================= CREATE CLASS =================
router.post("/", async (req, res) => {
  try {
    const { className, subjects = [] } = req.body;

    if (!className) {
      return res.status(400).json({ message: "Class name required" });
    }

    const exist = await ClassModel.findOne({ className });
    if (exist) {
      return res.status(400).json({ message: "Class already exists" });
    }

    const newClass = await ClassModel.create({ className, subjects });
    res.status(201).json(newClass);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ================= UPDATE CLASS =================
router.put("/:id", async (req, res) => {
  try {
    const { className, subjects } = req.body;

    const updated = await ClassModel.findByIdAndUpdate(
      req.params.id,
      { className, subjects },
      { new: true },
    );

    if (!updated) {
      return res.status(404).json({ message: "Class not found" });
    }

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ================= DELETE CLASS =================
router.delete("/:id", async (req, res) => {
  try {
    await ClassModel.findByIdAndDelete(req.params.id);
    res.json({ message: "Class deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
// ADD THIS ONLY (keep all your existing code SAME)

router.put("/reorder", async (req, res) => {
  try {
    const { classes } = req.body;

    for (let item of classes) {
      await ClassModel.findByIdAndUpdate(item._id, {
        order: item.order,
      });
    }

    res.json({ message: "Reordered" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
