import mongoose from "mongoose";

const attendanceSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admission",
      required: true,
    },
    fullName: { type: String, required: true },
    class: { type: String, required: true },
    section: { type: String, required: true },
    date: { type: String, required: true }, // save as 'YYYY-MM-DD'
    status: { type: String, enum: ["present", "absent"], default: "absent" },
  },
  { timestamps: true },
);

export const Attendance = mongoose.model("Attendance", attendanceSchema);
