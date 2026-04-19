import mongoose from "mongoose";
import Section from "./models/Section.js";

// ✅ Connect to MongoDB (without unsupported options)
mongoose
  .connect("mongodb://127.0.0.1:27017/Third-Project")
  .then(() => {
    console.log("MongoDB Connected Successfully");
    insertSections(); // call insert function after connection
  })
  .catch((err) => console.error("MongoDB connection error:", err));

// Classes and Sections
const classes = [
  "Nursery",
  "LKG",
  "UKG",
  "Class 1",
  "Class 2",
  "Class 3",
  "Class 4",
  "Class 5",
  "Class 6",
  "Class 7",
  "Class 8",
  "Class 9",
  "Class 10",
  "Class 11",
  "Class 12",
  "Master",
];
const sections = ["A", "B", "C", "D"];

// Insert Sections
async function insertSections() {
  try {
    for (const cls of classes) {
      for (const sec of sections) {
        const exists = await Section.findOne({ name: sec, className: cls });
        if (!exists) {
          await Section.create({ name: sec, className: cls });
          console.log(`Inserted section ${sec} for class ${cls}`);
        } else {
          console.log(`Section ${sec} for class ${cls} already exists`);
        }
      }
    }
    console.log("All sections inserted successfully!");
    mongoose.connection.close();
  } catch (err) {
    console.error("Error inserting sections:", err);
  }
}
