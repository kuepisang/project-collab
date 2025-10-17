import { Router } from "express";
import { bookController } from "../controller/book-controller";

const router = Router();

router.post("/", bookController);

export default router;