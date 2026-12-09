import { BaseService } from "../core/base.service.js";

export default new BaseService("lessons", { label: "Lesson", unique: ["title", "section_id"] });
