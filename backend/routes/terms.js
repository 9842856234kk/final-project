import express from "express";
import Term from "../models/Term.js";

const router = express.Router();

// GET all terms
router.get("/", async (req, res) => {
  const data = await Term.find({});
  res.json({ data });
});

// ADD term
router.post("/", async (req, res) => {
  const { name } = req.body;
  const exist = await Term.findOne({ name });
  if (exist) return res.status(400).json({ message: "Term exists" });
  const data = await Term.create({ name });
  res.json(data);
});

// UPDATE term
router.put("/:id", async (req, res) => {
  const { name } = req.body;
  const data = await Term.findByIdAndUpdate(
    req.params.id,
    { name },
    { new: true },
  );
  res.json(data);
});

// DELETE term
router.delete("/:id", async (req, res) => {
  await Term.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

export default router;
