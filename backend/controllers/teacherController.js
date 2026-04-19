import Teacher from "../models/Teacher.js";

// ✅ GET ALL TEACHERS//*

export const getTeachers = async (req, res) => {
  try {
    const { class: cls, section, subject } = req.query;

    const filter = {};

    if (cls) filter.class = cls;
    if (section) filter.section = section;
    if (subject) filter.subject = subject;

    console.log("Filter:", filter);

    const teachers = await Teacher.find(filter);

    console.log("Teachers Found:", teachers);

    res.status(200).json(teachers);
  } catch (err) {
    res.status(500).json({
      message: "Fetch failed",
      error: err.message,
    });
  }
};
// ✅ CREATE
export const createTeacher = async (req, res) => {
  try {
    const teacher = new Teacher(req.body);
    await teacher.save();
    res.status(201).json(teacher);
  } catch (err) {
    res.status(500).json({ message: "Create failed", error: err.message });
  }
};

// ✅ UPDATE
export const updateTeacher = async (req, res) => {
  try {
    const updated = await Teacher.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: "Update failed", err });
  }
};

// ✅ DELETE
export const deleteTeacher = async (req, res) => {
  try {
    await Teacher.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: "Delete failed", err });
  }
};
