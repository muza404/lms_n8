import { Router } from "express";
import adminRouter from "./admins.js";
import courseRouter from "./courses.js";
import enrollmentRouter from "./enrollments.js";

const router = Router();

router.use("/admins", adminRouter);
router.use("/courses", courseRouter);
router.use("/enrollments", enrollmentRouter);

export default router;

