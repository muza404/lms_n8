import pool from "../config/db.js";

class EnrollmentServices {
  async getCoursesByStudent(studentId) {
    const result = await pool.query(
      `SELECT c.id, c.title, c.description, c.price, c.status,
              cc.name AS category_name, e.enrolled_at
       FROM enrollments e
       JOIN courses c ON c.id = e.course_id
       LEFT JOIN course_categories cc ON cc.id = c.category_id
       WHERE e.student_id = $1
       ORDER BY e.enrolled_at DESC`,
      [studentId]
    );
    return result.rows;
  }

  async create({ student_id, course_id }) {
    const result = await pool.query(
      `INSERT INTO enrollments (student_id, course_id)
       VALUES ($1, $2) RETURNING *`,
      [student_id, course_id]
    );
    return result.rows[0];
  }
}

export default new EnrollmentServices();