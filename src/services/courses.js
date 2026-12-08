import pool from "../config/db.js";

class CourseServices {
  async getAll() {
    const result = await pool.query(
      `SELECT c.*, cc.name AS category_name
       FROM courses c
       LEFT JOIN course_categories cc ON cc.id = c.category_id
       ORDER BY c.id`
    );
    return result.rows;
  }

  async getOne(id) {
    const result = await pool.query("SELECT * FROM courses WHERE id = $1", [id]);
    return result.rows[0];
  }

  async create({ category_id, title, description, price, status }) {
    const result = await pool.query(
      `INSERT INTO courses (category_id, title, description, price, status)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [category_id, title, description, price ?? 0, status ?? "draft"]
    );
    return result.rows[0];
  }

    async update(id, { category_id, title, description, price, status }) {
    const result = await pool.query(
      `UPDATE courses SET
         category_id = COALESCE($1, category_id),
         title = COALESCE($2, title),
         description = COALESCE($3, description),
         price = COALESCE($4, price),
         status = COALESCE($5, status)
       WHERE id = $6 RETURNING *`,
      [category_id, title, description, price, status, id]
    );
    return result.rows[0];
  }

  async remove(id) {
    const result = await pool.query(
      "DELETE FROM courses WHERE id = $1 RETURNING *",
      [id]
    );
    return result.rows[0];
  }
}

export default new CourseServices();