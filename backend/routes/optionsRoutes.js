import express from "express";
import { getClasses, getSections } from "../controllers/optionsController.js";

const router = express.Router();

router.get("/classsubjects", getClasses);
router.get("/sections", getSections);

export default router;
