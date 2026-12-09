import { Router } from "express";
import { verifyToken } from "../middlewares/auth.js";
import auth from "./auth.js";
import admins from "./admins.js";
import teachers from "./teachers.js";
import categories from "./categories.js";
import courses from "./courses.js";
import sections from "./sections.js";
import lessons from "./lessons.js";
import materials from "./materials.js";
import tasks from "./tasks.js";
import exam from "./exam.js";

const router = Router();

router.use("/auth", auth);

// .env da AUTH_REQUIRED=true bo'lsa, quyidagi barcha route'lar token talab qiladi
router.use((req, res, next) => (process.env.AUTH_REQUIRED === "true" ? verifyToken(req, res, next) : next()));

router.use("/admins", admins);
router.use("/teachers", teachers);
router.use("/categories", categories);
router.use("/courses", courses);
router.use("/sections", sections);
router.use("/lessons", lessons);
router.use("/materials", materials);
router.use("/tasks", tasks);
router.use(["/exams", "/exam"], exam);

export default router;
