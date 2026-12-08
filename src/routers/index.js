import { Router } from "express";
import adminRouter from "./admins.js";
import courseRouter from "./courses.js";

const router = Router();

router.use("/admins", adminRouter);
router.use("/courses", courseRouter);

export default router;