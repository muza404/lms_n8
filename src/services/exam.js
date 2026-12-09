import { BaseService } from "../core/base.service.js";

export default new BaseService("exams", { label: "Exam", unique: ["title", "course_id"] });
