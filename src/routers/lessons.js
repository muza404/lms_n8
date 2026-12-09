import { createRouter } from "../core/base.router.js";
import controller from "../controllers/lessons.js";

export default createRouter(controller, {
  title: { type: "string", required: true, min: 2, max: 150 },
  video_url: { type: "url" },
  section_id: { type: "int", required: true },
});
