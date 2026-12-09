import { BaseService } from "../core/base.service.js";

export default new BaseService("materials", { label: "Material", unique: ["title", "lesson_id"] });
