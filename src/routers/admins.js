import { Router } from "express";
import adminController from "../controllers/admins.js";

const router = Router();

router.get("/", adminController.getAll);
router.get("/:id", adminController.getOne);
router.post("/", adminController.create);
router.delete("/:id", adminController.remove);

export default router;