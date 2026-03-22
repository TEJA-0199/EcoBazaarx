import express from "express";

import { predictProduct } from "../controllers/predictionController.js";
import { getRecommendation } from "../controllers/recommendationController.js";

const router = express.Router();

// Prediction API
router.get("/predict/:id", predictProduct);

// Recommendation API
router.get("/recommend/:id", getRecommendation);

export default router;