/* eslint-disable no-undef */
const Student = require("../models/Student");

// GET → filter students by class, section, subject, and teacher
exports.getStudents = async (req, res) => {
  try {
    const { class: cls, section, subject, teacherId } = req.query;

    if (!cls || !section || !subject || !teacherId)
      return res.status(400).json({ message: "Missing filter parameters" });

    const students = await Student.find({
      class: cls,
      section: section,
      teacherId: teacherId,
      $or: [
        { subjects: subject }, // if multiple subjects
        { subject: subject }, // fallback if single subject
      ],
    }).sort({ fullName: 1 });

    res.json(students);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "❌ Failed to fetch students" });
  }
};

// ADD, UPDATE, DELETE can remain the same
exports.addStudent = async (req, res) => {
  try {
    const { fullName, class: cls, section, subjects, teacherId } = req.body;

    if (!fullName || !cls || !section || !subjects || !teacherId) {
      return res.status(400).json({
        message: "All fields required including teacherId",
      });
    }

    const student = new Student({
      fullName,
      class: cls,
      section,
      subjects,
      teacherId, // ✅ MUST SAVE THIS
    });

    await student.save();

    res.json({ message: "✅ Student added", student });
    // eslint-disable-next-line no-unused-vars
  } catch (err) {
    res.status(500).json({ message: "❌ Error" });
  }
};
