import mongoose from "mongoose";

const ResultSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admission",
      required: true,
    },
    studentName: { type: String, required: true },
    class: { type: String, required: true },
    section: { type: String, required: true },
    subject: { type: String, required: true },
    term: { type: String, required: true },
    theoryMarks: { type: Number, default: 0 },
    practicalMarks: { type: Number, default: 0 },
    teacherId: { type: String, required: true },
    teacherName: { type: String, required: true },
  },
  { timestamps: true },
);

export default mongoose.model("Result", ResultSchema);
