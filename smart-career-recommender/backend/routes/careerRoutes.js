import express from "express";
import { getRecommendation } from "../controllers/careerController.js";

const router = express.Router();

router.post("/recommend", getRecommendation);

export default router;
