import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import path from "path";
import process from "process";

import admissionRoutes from "./routes/admissionRoutes.js";
import resultRoutes from "./routes/resultRoutes.js";
import resultfRoutes from "./routes/resultfRoutes.js";
import homeworkRoutes from "./routes/homework.js";
import attendanceRoutes from "./routes/AttendanceRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import homeworkuRoutes from "./routes/HomeworkuRoutes.js";
import feeRoutes from "./routes/feeRoutes.js";
import TeacherRoutes from "./routes/TeacherRoutes.js";
import termRoutes from "./routes/terms.js";
import sectionRoutes from "./routes/sections.js";
import ClassSubject from "./routes/ClassSubject.js";
import optionsRoutes from "./routes/optionsRoutes.js";

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// ----------------------
//   MONGODB CONNECTION
// ----------------------
const MONGO_URI =
  "mongodb+srv://9803421322kk_db_user:koirala2001@cluster0.g8a9cen.mongodb.net/";

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch((err) => console.log("❌ MongoDB Connection Error:", err));

// ----------------------
//        ROUTES
// ----------------------
app.use("/api/teachers", TeacherRoutes);
app.use("/api/admission", admissionRoutes);
app.use("/api/results", resultRoutes);
app.use("/api/resultf", resultfRoutes);
app.use("/api/homework", homeworkRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api", userRoutes);
app.use("/api/homeworku", homeworkuRoutes);
app.use("/api/fees", feeRoutes);
app.use("/api/terms", termRoutes);
app.use("/api/sections", sectionRoutes);
app.use("/api/classsubjects", ClassSubject);
app.use("/api", optionsRoutes);
app.use("/logos", express.static(path.join(process.cwd(), "logos")));

export default app;
