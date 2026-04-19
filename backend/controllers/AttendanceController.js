import { Attendance } from "../models/Attendance.js";
import { AdmissionModel } from "../models/AdmissionModel.js";

/* ===== LOAD STUDENTS + EXISTING ATTENDANCE ===== */
export const deleteAttendanceRecord = async (req, res) => {
  try {
    const { studentId, date } = req.body;
    if (!studentId || !date)
      return res.json({ success: false, message: "Invalid request" });

    await Attendance.deleteOne({ studentId, date });
    res.json({ success: true, message: "Deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error });
  }
};

export const loadAttendancePage = async (req, res) => {
  try {
    const { class: cls, section, date } = req.query;
    if (!cls || !section || !date)
      return res.json({ success: false, data: [] });

    // Get admitted students
    const students = await AdmissionModel.find({ class: cls, section });

    // Get existing attendance
    const existing = await Attendance.find({ class: cls, section, date });

    // Map attendance
    const attendanceMap = {};
    existing.forEach((a) => {
      attendanceMap[a.studentId] = a.status;
    });

    // Combine
    const finalData = students.map((s) => ({
      studentId: s._id,
      fullName: s.fullName,
      status: attendanceMap[s._id] || "absent",
    }));

    res.json({ success: true, data: finalData });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server Error", error });
  }
};

/* ===== SAVE ATTENDANCE BULK ===== */
export const saveAttendance = async (req, res) => {
  try {
    const { class: cls, section, date, records } = req.body;

    for (const record of records) {
      await Attendance.findOneAndUpdate(
        { studentId: record.studentId, date },
        {
          studentId: record.studentId,
          fullName: record.fullName,
          class: cls,
          section,
          date,
          status: record.status,
        },
        { upsert: true, new: true },
      );
    }

    res.json({ success: true, message: "Attendance saved successfully ✅" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Save Failed", error });
  }
};
