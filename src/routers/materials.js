import { createRouter } from "../core/base.router.js";
import controller from "../controllers/materials.js";

export default createRouter(controller, {
  title: { type: "string", required: true, min: 2, max: 150 },
  file_url: { type: "url" },
  lesson_id: { type: "int", required: true },
});
