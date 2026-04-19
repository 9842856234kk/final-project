/* eslint-disable no-undef */
const mongoose = require("mongoose");

const StudentSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    class: { type: String, required: true },
    section: { type: String, required: true },
    subjects: [{ type: String }], // optional multiple subjects
    teacherId: { type: mongoose.Schema.Types.ObjectId, ref: "Teacher" }, // link to teacher
  },
  { timestamps: true },
);

module.exports = mongoose.model("Student", StudentSchema);
