import mongoose from "mongoose";
import { NEPAL_SUBJECTS } from "../data/nepalSubject.js";
import ClassSubject from "../models/ClassSubject.model.js";

await mongoose.connect("mongodb://127.0.0.1:27017/Third-Project");

for (const cls in NEPAL_SUBJECTS) {
  const exists = await ClassSubject.findOne({ className: cls });

  if (!exists) {
    await ClassSubject.create({
      className: cls,
      subjects: NEPAL_SUBJECTS[cls],
    });
    console.log(`✅ Inserted subjects for ${cls}`);
  } else {
    console.log(`⚠️ Already exists: ${cls}`);
  }
}

console.log("🎉 Subject seeding completed");
process.exit();
