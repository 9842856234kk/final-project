import { AdmissionModel } from "../models/AdmissionModel.js";
const Admission = AdmissionModel;

// GET STUDENTS BY CLASS AND SECTION
export const getStudents = async (req, res) => {
  try {
    const { classes, sections } = req.query;
    if (!classes || !sections)
      return res.status(400).json({ message: "Class and Section are required" });

    const students = await Admission.find({
      class: classes,
      section: sections,
    }).sort({ fullName: 1 });

    res.json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
// ✅ GET ALL ADMISSIONS
export const getAllAdmissions = async (req, res) => {
  console.log("GET /api/admission called");
  const admissions = await AdmissionModel.find({});
  console.log("Admissions fetched:", admissions);
  res.json(admissions);
};

// ✅ CREATE ADMISSION
export const createAdmission = async (req, res) => {
  try {
    const admission = new Admission(req.body);
    await admission.save();
    res.status(201).json(admission);
  } catch (err) {
    console.error("CREATE ERROR:", err);
    res.status(500).json({ message: "Create failed", error: err.message });
  }
};

// ✅ UPDATE
export const updateAdmission = async (req, res) => {
  try {
    const updated = await Admission.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: "Update failed", err });
  }
};

// ✅ DELETE
export const deleteAdmission = async (req, res) => {
  try {
    await Admission.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Delete failed", err });
  }
};

export const getStudentsByClassSection = async (req, res) => {
  const { class: className, section } = req.query;

  const students = await Admission.find({
    class: className,
    section,
  });

  res.json(students);
};
