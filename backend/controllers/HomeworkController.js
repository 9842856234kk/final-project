import Homework from "../models/Homework.js";

// CREATE
export const createHomework = async (req, res) => {
  try {
    const homework = new Homework({
      ...req.body,
      className: req.body.className.trim(),
    });

    await homework.save();
    res.status(201).json(homework);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL
export const getAllHomework = async (req, res) => {
  try {
    const homework = await Homework.find().sort({ createdAt: -1 });
    res.json(homework);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// SEARCH
export const searchHomework = async (req, res) => {
  try {
    const { className, title } = req.query;

    if (!className || !title) {
      return res.status(400).json({ message: "Class and title are required" });
    }

    // Case-insensitive search for title
    const homework = await Homework.find({
      className: className.trim(),
      title: { $regex: title.trim(), $options: "i" },
    });

    if (!homework.length) {
      return res
        .status(404)
        .json({ message: "No homework found for this class and title" });
    }

    res.json(homework);
  } catch (err) {
    console.error("Homework search error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// UPDATE
export const updateHomework = async (req, res) => {
  try {
    const updated = await Homework.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE
export const deleteHomework = async (req, res) => {
  try {
    await Homework.findByIdAndDelete(req.params.id);
    res.json({ message: "Homework deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
