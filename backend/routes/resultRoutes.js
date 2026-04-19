import express from "express";
import {
  saveAllResults,
  getAllResults,
  updateResult,
  deleteResult,
  deleteMultipleResults,
} from "../controllers/resultController.js";

const router = express.Router();

router.post("/", saveAllResults);
router.get("/", getAllResults);
router.put("/:id", updateResult);
router.delete("/:id", deleteResult);
router.post("/multiple-delete", deleteMultipleResults);

export default router;
