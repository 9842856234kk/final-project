import Result from "../models/Result.js";
import { AdmissionModel } from "../models/AdmissionModel.js";

// GET students by class & section
export const getStudentsByClassSection = async (req, res) => {
  try {
    const { class: className, section } = req.query;

    if (!className || !section)
      return res.status(400).json({ message: "Class & Section required" });

    const students = await AdmissionModel.find({
      classes: className,
      sections: section,
    }).sort({ fullName: 1 });

    res.json({ data: students });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

// SEARCH results
export const searchResultByClassSection = async (req, res) => {
  try {
    const { class: className, section, term, studentId } = req.query;

    if (!className || !section || !term)
      return res.status(400).json({ message: "Class, Section, Term required" });

    const filter = {
      class: className,
      section,
      term,
    };

    if (studentId) filter.studentId = studentId;

    const results = await Result.find(filter).sort({ subject: 1 });

    if (!results.length)
      return res.status(404).json({ message: "No results found" });

    if (studentId) {
      return res.json({
        studentId: results[0].studentId,
        studentName: results[0].studentName,
        class: results[0].class,
        section: results[0].section,
        term: results[0].term,
        subjects: results.map((r) => ({
          subject: r.subject,
          theoryMarks: r.theoryMarks,
          practicalMarks: r.practicalMarks,
          teacherName: r.teacherName,
        })),
      });
    }

    res.json(results);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};
