import mongoose from "mongoose";

const teacherSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true },
    class: { type: String, required: true }, // main class teacher teaches
    section: { type: String, required: true },
    subject: { type: String, required: true }, // multiple subjects possible
    address: { type: String, required: true },
    status: { type: String, default: "Active" },
  },
  { timestamps: true },
);

export default mongoose.model("Teacher", teacherSchema);
