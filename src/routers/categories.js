import { createRouter } from "../core/base.router.js";
import controller from "../controllers/categories.js";

export default createRouter(controller, {
  name: { type: "string", required: true, min: 2, max: 100 },
});
