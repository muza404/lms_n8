import jwt from "jsonwebtoken";
import { jwtSecret } from "../config/jwt.js";

// Postman'da header: token = <login qaytargan token>  (yoki Authorization: Bearer ...)
export function verifyToken(req, res, next) {
  const raw = req.headers.token || req.headers.authorization;
  const token = raw && raw.startsWith("Bearer ") ? raw.slice(7) : raw;
  if (!token) return res.status(401).json({ status: 401, message: "Token is required" });
  try {
    req.user = jwt.verify(token, jwtSecret());
    next();
  } catch {
    res.status(401).json({ status: 401, message: "Invalid or expired token" });
  }
}
