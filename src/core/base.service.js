import bcrypt from "bcryptjs";
import pool from "../config/db.js";
import { AppError } from "./AppError.js";

const COLUMN_RE = /^[a-z_][a-z0-9_]*$/;

// Barcha modullar uchun umumiy CRUD (class asosida)
export class BaseService {
  /**
   * table    - jadval nomi
   * label    - javob xabarlarida ko'rinadigan nom (Admin, Course ...)
   * unique   - takrorlanmasligi kerak bo'lgan ustunlar (masalan ["phone"])
   * select   - GET uchun maxsus SELECT (JOIN bilan), WHERE/ORDER yozilmaydi
   */
  constructor(table, { label, unique = [], select, orderBy = "id", idColumn = "id" } = {}) {
    this.table = table;
    this.label = label || table;
    this.unique = unique;
    this.select = select || `SELECT * FROM ${table}`;
    this.orderBy = orderBy;
    this.idColumn = idColumn;
  }

  clean(row) {
    if (row) delete row.password; // parol hech qachon qaytmaydi
    return row;
  }

  async prepare(data) {
    const cols = Object.keys(data).filter((c) => COLUMN_RE.test(c));
    const values = [];
    for (const c of cols) {
      values.push(c === "password" ? await bcrypt.hash(String(data[c]), 10) : data[c]);
    }
    return { cols, values };
  }

  // Bir xil ma'lumot ikkinchi marta qo'shilsa -> 409 "already exists"
  async checkUnique(data, excludeId) {
    if (!this.unique.length) return;
    const params = [];
    const conds = [];
    for (const col of this.unique) {
      if (data[col] === undefined || data[col] === null) return;
      params.push(String(data[col]));
      conds.push(`LOWER(${col}::text) = LOWER($${params.length})`);
    }
    let sql = `SELECT id FROM ${this.table} WHERE ${conds.join(" AND ")}`;
    if (excludeId) {
      params.push(excludeId);
      sql += ` AND id <> $${params.length}`;
    }
    const { rows } = await pool.query(sql, params);
    if (rows.length) {
      throw new AppError(409, `${this.label} already exists (${this.unique.join(", ")})`);
    }
  }

  async create(data) {
    await this.checkUnique(data);
    const { cols, values } = await this.prepare(data);
    const marks = cols.map((_, i) => `$${i + 1}`).join(", ");
    const { rows } = await pool.query(
      `INSERT INTO ${this.table} (${cols.join(", ")}) VALUES (${marks}) RETURNING *`,
      values
    );
    return this.clean(rows[0]);
  }

  // ?limit=5&page=2&order=desc  -> LIMIT / OFFSET / ORDER
  async getAll(query = {}) {
    const dir = String(query.order).toLowerCase() === "desc" ? "DESC" : "ASC";
    let sql = `${this.select} ORDER BY ${this.orderBy} ${dir}`;
    const params = [];
    const limit = Number.parseInt(query.limit, 10);
    if (limit > 0) {
      const size = Math.min(limit, 100);
      const page = Math.max(Number.parseInt(query.page, 10) || 1, 1);
      params.push(size, (page - 1) * size);
      sql += ` LIMIT $1 OFFSET $2`;
    }
    const { rows } = await pool.query(sql, params);
    return rows.map((r) => this.clean(r));
  }

  async getById(id) {
    const { rows } = await pool.query(`${this.select} WHERE ${this.idColumn} = $1`, [id]);
    return this.clean(rows[0]);
  }

  async update(id, data) {
    const { rows: found } = await pool.query(`SELECT * FROM ${this.table} WHERE id = $1`, [id]);
    if (!found[0]) return null;
    await this.checkUnique({ ...found[0], ...data }, id);
    const { cols, values } = await this.prepare(data);
    const set = cols.map((c, i) => `${c} = $${i + 1}`).join(", ");
    const { rows } = await pool.query(
      `UPDATE ${this.table} SET ${set} WHERE id = $${cols.length + 1} RETURNING *`,
      [...values, id]
    );
    return this.clean(rows[0]);
  }

  async delete(id) {
    const { rows } = await pool.query(`DELETE FROM ${this.table} WHERE id = $1 RETURNING *`, [id]);
    return this.clean(rows[0]);
  }
}
