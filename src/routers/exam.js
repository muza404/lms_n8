import { createRouter } from "../core/base.router.js";
import controller from "../controllers/exam.js";

export default createRouter(controller, {
  title: { type: "string", required: true, min: 2, max: 150 },
  max_score: { type: "int" },
  course_id: { type: "int", required: true },
});
