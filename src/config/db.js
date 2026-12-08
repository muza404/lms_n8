import { configDotenv } from "dotenv";
import { Pool } from "pg";
configDotenv()

const pool = new Pool({
    host:process.env.DB_HOST,
    port:process.env.DB_PORT,
    user:process.env.DB_USER,
    database:process.env.DB_NAME,
    password:process.env.DB_PASSWORD,
})

pool
  .query("SELECT current_database() AS db")
  .then((r) => console.log("Ulangan baza:", r.rows[0].db))
  .catch((e) => console.log("Ulanish xatosi:", e.message));

export default pool