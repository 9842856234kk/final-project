import { AdmissionModel } from "../models/AdmissionModel.js";

// Get all classes
export const getClasses = async (req, res) => {
  try {
    const classes = await AdmissionModel.distinct("classes");
    const data = classes.map((c) => ({ className: c }));
    res.json({ data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

// Get all sections with className
export const getSections = async (req, res) => {
  try {
    const sections = await AdmissionModel.find({}, "classes sections");
    const map = new Set();
    const data = [];

    sections.forEach((s) => {
      const key = `${s.classes}-${s.sections}`;
      if (!map.has(key)) {
        map.add(key);
        data.push({ className: s.classes, name: s.sections });
      }
    });

    res.json({ data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};
