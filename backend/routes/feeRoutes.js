import express from "express";
import {
  addFee,
  getAllFees,
  updateFee,
  deleteFee,
  getFeesByStudent,
} from "../controllers/feeController.js";

const router = express.Router();

router.post("/add", addFee);
router.get("/all", getAllFees);
router.put("/update/:id", updateFee);
router.delete("/delete/:id", deleteFee);
router.get("/student/:id", getFeesByStudent);

export default router;
