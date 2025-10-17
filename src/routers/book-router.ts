import { Router } from "express";
import { createBookController } from "../controller/book-controller";

const router = Router();

router.post("/", createBookController);

export default router;