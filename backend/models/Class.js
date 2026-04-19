import mongoose from "mongoose";

const ClassSchema = new mongoose.Schema({
  className: { type: String, required: true, unique: true },
  subjects: { type: [String], default: [] },
});

export default mongoose.model("Class", ClassSchema);
