import mongoose from "mongoose";

const homeworkSchema = new mongoose.Schema(
  {
    className: {
      type: String,
      required: true,
      trim: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    date: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

homeworkSchema.index({ className: 1, date: 1 });

export default mongoose.model("Homework", homeworkSchema);
