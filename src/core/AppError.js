export class AppError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

// Barcha xatolarni bitta joyda JSON ko'rinishida qaytaramiz
export function sendError(res, err, label = "Record") {
  if (err instanceof AppError) {
    return res.status(err.status).json({ status: err.status, message: err.message });
  }
  if (err.code === "23505") {
    return res.status(409).json({ status: 409, message: `${label} already exists` });
  }
  if (err.code === "23503") {
    return res.status(400).json({ status: 400, message: "Related record not found (check the ids you sent)" });
  }
  if (err.code === "23502") {
    return res.status(400).json({ status: 400, message: "A required field is missing" });
  }
  if (err.code === "22P02" || err.code === "22003" || err.code === "22007" || err.code === "22008") {
    return res.status(400).json({ status: 400, message: "Invalid value sent" });
  }
  console.error(err);
  return res.status(500).json({ status: 500, message: "Internal server error" });
}
