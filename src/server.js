import "dotenv/config";
import express from "express";
import router from "./routers/index.js";

const app = express();
app.use(express.json());

app.get("/", (req, res) => res.json({ message: "ITLive Academy API" }));
app.use("/api/v1", router);

app.use((req, res) => res.status(404).json({ status: 404, message: "Route not found" }));

// noto'g'ri JSON yuborilganda server yiqilmasin
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ status: 400, message: "Invalid JSON body" });
  }
  console.error(err);
  res.status(500).json({ status: 500, message: "Internal server error" });
});

const PORT = process.env.PORT || 5050;
app.listen(PORT, () => console.log(`Server http://localhost:${PORT} da ishlayapti`));
