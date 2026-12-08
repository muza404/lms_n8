import { Router } from "express";
import courseController from "../controllers/courses.js";

const router = Router();

router.get("/", courseController.getAll);
router.get("/:id", courseController.getOne);
router.post("/", courseController.create);
router.delete("/:id", courseController.remove);
router.put("/:id", courseController.update);

export default router;