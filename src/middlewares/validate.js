const PHONE_RE = /^998\d{9}$/; // 998 + 9 ta raqam: 998901234567

export const normalizePhone = (v) => String(v).replace(/[\s\-()+]/g, "");

function bad(res, errors) {
  return res.status(400).json({ status: 400, message: errors[0], errors });
}

/**
 * schema misoli:
 *  fullname: { type: "string", required: true, min: 3, max: 100 }
 *  phone:    { type: "phone",  required: true }
 * partial=true bo'lsa (PUT) majburiylik tekshirilmaydi.
 * Schema'da yo'q maydonlar o'chirib tashlanadi.
 */
export function validate(schema, { partial = false } = {}) {
  return (req, res, next) => {
    const body = req.body;
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return bad(res, ["Request body must be a JSON object"]);
    }

    const errors = [];
    const clean = {};

    for (const [field, rule] of Object.entries(schema)) {
      let value = body[field];
      if (typeof value === "string") value = value.trim();

      if (value === undefined || value === null || value === "") {
        if (rule.required && !partial) errors.push(`${field} is required`);
        continue;
      }

      switch (rule.type) {
        case "string": {
          if (typeof value !== "string") { errors.push(`${field} must be text`); break; }
          if (rule.min && value.length < rule.min) errors.push(`${field} must be at least ${rule.min} characters`);
          if (rule.max && value.length > rule.max) errors.push(`${field} must be at most ${rule.max} characters`);
          break;
        }
        case "phone": {
          value = normalizePhone(value);
          if (!PHONE_RE.test(value)) errors.push("phone is invalid. Use format 998901234567 (998 + 9 digits)");
          break;
        }
        case "password": {
          value = String(value);
          if (value.length < 6) errors.push("password must be at least 6 characters");
          if (value.length > 64) errors.push("password must be at most 64 characters");
          break;
        }
        case "number": {
          const n = Number(value);
          if (!Number.isFinite(n)) { errors.push(`${field} must be a number`); break; }
          if (n < (rule.min ?? 0)) errors.push(`${field} must be at least ${rule.min ?? 0}`);
          value = n;
          break;
        }
        case "int": {
          const n = Number(value);
          if (!Number.isInteger(n) || n < 1 || n > 2147483647) errors.push(`${field} must be a positive integer`);
          value = n;
          break;
        }
        case "date": {
          if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value) || Number.isNaN(Date.parse(value))) {
            errors.push(`${field} must be a date like 2026-12-31`);
          }
          break;
        }
        case "url": {
          try {
            const u = new URL(String(value));
            if (!["http:", "https:"].includes(u.protocol)) throw new Error();
          } catch {
            errors.push(`${field} must be a valid http(s) link`);
          }
          break;
        }
        case "enum": {
          if (!rule.values.includes(value)) errors.push(`${field} must be one of: ${rule.values.join(", ")}`);
          break;
        }
      }
      clean[field] = value;
    }

    if (errors.length) return bad(res, errors);
    if (partial && Object.keys(clean).length === 0) return bad(res, ["Nothing to update"]);

    req.body = clean;
    next();
  };
}

export function validateId(req, res, next) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1 || id > 2147483647) {
    return bad(res, ["id must be a positive integer"]);
  }
  next();
}
