import { Router } from "express";
import enrollmentController from "../controllers/enrollments.js";

const router = Router();

router.post("/", enrollmentController.create);
router.get("/student/:id", enrollmentController.getCoursesByStudent);

export default router;