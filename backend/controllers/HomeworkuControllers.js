import Homework from "../models/homeworku.js";

// Search homework by class + title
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
