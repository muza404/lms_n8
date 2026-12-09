import { BaseService } from "../core/base.service.js";

// GET /courses/all kategoriya va ustoz nomini ham qaytaradi (JOIN)
export default new BaseService("courses", {
  label: "Course",
  unique: ["name"],
  select: `SELECT c.*, cat.name AS category_name, t.fullname AS teacher_name
           FROM courses c
           LEFT JOIN categories cat ON cat.id = c.category_id
           LEFT JOIN teachers t ON t.id = c.teacher_id`,
  orderBy: "c.id",
  idColumn: "c.id",
});
