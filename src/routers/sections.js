import { createRouter } from "../core/base.router.js";
import controller from "../controllers/sections.js";

export default createRouter(controller, {
  name: { type: "string", required: true, min: 2, max: 150 },
  course_id: { type: "int", required: true },
});
