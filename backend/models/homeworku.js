// models/Homework.js
import mongoose from "mongoose";

const HomeworkSchema = new mongoose.Schema(
  {
    className: { type: String, required: true, trim: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    date: { type: String, required: true }, 
  },
  { timestamps: true }
);

export default mongoose.model("homeworku", HomeworkSchema);
