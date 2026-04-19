import mongoose from "mongoose";

const admissionSchema = new mongoose.Schema(
  {
    class: { type: String, required: true },
    section: { type: String, required: true },
    fullName: { type: String, required: true },
    dob: { type: Date, required: true },
    gender: { type: String, required: true },
    guardianName: { type: String, required: true },
    contact: { type: String, required: true },
    address: { type: String, required: true },
    nationality: { type: String, default: "Nepali" },
    previousSchool: { type: String },
    bloodGroup: { type: String },
    subjects: { type: [String], default: [] },
  },
  { timestamps: true },
);

export const AdmissionModel = mongoose.model("Admission", admissionSchema);
