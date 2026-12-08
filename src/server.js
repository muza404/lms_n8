import express from "express";
import "dotenv/config";
import router from "./routers/index.js";

const app = express();

app.use(express.json());
app.use("/api/v1", router);

app.listen(process.env.PORT || 5050, () => console.log("server is running " + (process.env.PORT || 5050)));