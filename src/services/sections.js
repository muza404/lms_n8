import { BaseService } from "../core/base.service.js";

export default new BaseService("sections", { label: "Section", unique: ["name", "course_id"] });
