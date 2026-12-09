import { createRouter } from "../core/base.router.js";
import controller from "../controllers/teachers.js";

export default createRouter(controller, {
  fullname: { type: "string", required: true, min: 3, max: 100 },
  phone: { type: "phone", required: true },
  password: { type: "password", required: true },
  specialty: { type: "string", max: 100 },
});
