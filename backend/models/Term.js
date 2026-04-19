import mongoose from "mongoose";

const TermSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
});

export default mongoose.model("Term", TermSchema);
