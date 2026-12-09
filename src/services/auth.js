import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import pool from "../config/db.js";
import { jwtSecret } from "../config/jwt.js";
import adminsService from "./admins.js";

const TABLES = { admin: "admins", teacher: "teachers" };

class AuthService {
  // register: yangi admin yaratadi (telefon takrorlansa 409 qaytadi)
  async register(data) {
    return adminsService.create(data);
  }

  async login({ phone, password, role = "admin" }) {
    const { rows } = await pool.query(`SELECT * FROM ${TABLES[role]} WHERE phone = $1`, [phone]);
    const user = rows[0];
    if (!user) return null;
    const ok = await bcrypt.compare(String(password), user.password);
    if (!ok) return null;
    const token = jwt.sign({ id: user.id, role }, jwtSecret(), { expiresIn: "1d" });
    return { token, user: { id: user.id, fullname: user.fullname, phone: user.phone, role } };
  }
}

export default new AuthService();
