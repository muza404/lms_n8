import { createRouter } from "../core/base.router.js";
import controller from "../controllers/courses.js";

export default createRouter(controller, {
  name: { type: "string", required: true, min: 2, max: 150 },
  description: { type: "string", max: 2000 },
  price: { type: "number", required: true, min: 0 },
  category_id: { type: "int", required: true },
  teacher_id: { type: "int", required: true },
});
