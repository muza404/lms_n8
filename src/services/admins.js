import pool from "../config/db.js";

class AdminServices {
  async getAll() {
    const result = await pool.query("SELECT * FROM admins ORDER BY id");
    return result.rows;
  }

  async getOne(id) {
    const result = await pool.query("SELECT * FROM admins WHERE id = $1", [id]);
    return result.rows[0];
  }

  async create({ full_name, email, password }) {
    const result = await pool.query(
      "INSERT INTO admins (full_name, email, password) VALUES ($1, $2, $3) RETURNING *",
      [full_name, email, password]
    );
    return result.rows[0];
  }

  async remove(id) {
    const result = await pool.query(
      "DELETE FROM admins WHERE id = $1 RETURNING *",
      [id]
    );
    return result.rows[0];
  }
}

export default new AdminServices();