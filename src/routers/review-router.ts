import { Router } from "express";
import { createReviewController } from "../controller/review-controller";

const router = Router();

router.post("/", createReviewController);

export default router;