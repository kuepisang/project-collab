import { Router } from "express";
import { reviewController } from "../controller/review.controller";

const router = Router();

router.post("/", reviewController);

export default router;
