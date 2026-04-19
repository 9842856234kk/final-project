import express from "express";
import {
  loadAttendancePage,
  saveAttendance,
  deleteAttendanceRecord,
} from "../controllers/AttendanceController.js";

const router = express.Router();

router.get("/", loadAttendancePage);
router.post("/save-bulk", saveAttendance);
router.post("/delete", deleteAttendanceRecord);

export default router;
