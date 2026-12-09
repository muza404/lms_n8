import { BaseService } from "../core/base.service.js";

export default new BaseService("tasks", { label: "Task", unique: ["title", "lesson_id"] });
