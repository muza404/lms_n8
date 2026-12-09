import { createRouter } from "../core/base.router.js";
import controller from "../controllers/tasks.js";

export default createRouter(controller, {
  title: { type: "string", required: true, min: 2, max: 150 },
  description: { type: "string", max: 2000 },
  deadline: { type: "date" },
  lesson_id: { type: "int", required: true },
});
