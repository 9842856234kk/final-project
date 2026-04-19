import express from "express";
import {
  createHomework,
  getAllHomework,
  searchHomework,
  updateHomework,
  deleteHomework,
} from "../controllers/HomeworkController.js";

const router = express.Router();

router.post("/", createHomework);
router.get("/", getAllHomework);
router.get("/search", searchHomework);
router.put("/:id", updateHomework);
router.delete("/:id", deleteHomework);

export default router;
