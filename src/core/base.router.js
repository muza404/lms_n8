import { Router } from "express";
import { validate, validateId } from "../middlewares/validate.js";

// schema - shu modulning maydonlari va tekshiruv qoidalari
export function createRouter(controller, schema) {
  const router = Router();
  router.post("/", validate(schema), controller.create);
  router.get("/", controller.getAll);
  router.get("/all", controller.getAll); // Postman: GET .../all
  router.get("/:id", validateId, controller.getById);
  router.put("/:id", validateId, validate(schema, { partial: true }), controller.update);
  router.delete("/:id", validateId, controller.delete);
  return router;
}
