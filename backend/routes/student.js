/* eslint-disable no-undef */
const express = require("express");
const router = express.Router();
const {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} = require("../controllers/studentController");

// GET → filtered students
router.get("/", getStudents);

// POST → add student
router.post("/", addStudent);

// PUT → update student
router.put("/:id", updateStudent);

// DELETE → remove student
router.delete("/:id", deleteStudent);

module.exports = router;
