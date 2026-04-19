import mongoose from "mongoose";

const SectionSchema = new mongoose.Schema({
  className: { type: String, required: true }, // Must match ClassSubject.className
  name: { type: String, required: true }, // "A", "B", "C"
});

export default mongoose.model("Section", SectionSchema);
