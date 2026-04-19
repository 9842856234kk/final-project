import Section from "../models/Section.js"; // Your Mongoose Section model

// GET all sections, grouped by class
export const getSections = async (req, res) => {
  try {
    const sections = await Section.find();

    // Group sections by className, trim for safety
    const sectionsByClass = {};
    sections.forEach((s) => {
      const cls = s.className.trim();
      const sec = s.name.trim();
      if (!sectionsByClass[cls]) sectionsByClass[cls] = [];
      if (!sectionsByClass[cls].includes(sec)) sectionsByClass[cls].push(sec);
    });

    res.json({ data: sections, grouped: sectionsByClass });
  } catch (err) {
    console.error("Sections fetch error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
