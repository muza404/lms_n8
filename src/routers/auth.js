import { Router } from "express";
import controller from "../controllers/auth.js";
import { validate } from "../middlewares/validate.js";

const router = Router();

router.post(
  "/register",
  validate({
    fullname: { type: "string", required: true, min: 3, max: 100 },
    phone: { type: "phone", required: true },
    password: { type: "password", required: true },
  }),
  controller.register
);

router.post(
  "/login",
  validate({
    phone: { type: "phone", required: true },
    password: { type: "password", required: true },
    role: { type: "enum", values: ["admin", "teacher"] },
  }),
  controller.login
);

export default router;
