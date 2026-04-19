// routes/homeworkRoutes.js
import express from "express";
import { searchHomework } from "../controllers/HomeworkuControllers.js";

const router = express.Router();

// GET /api/homework/search?className=11&title=Eco
router.get("/search", searchHomework);

export default router;
