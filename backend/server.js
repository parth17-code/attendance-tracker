import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import studentRoutes from "./Routes/studentRoute.js";
import { db } from "./db.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

app.use("/project/students", studentRoutes);

app.get("/", (req, res) => {
  res.send("Server is running ✅");
});

app.listen(process.env.PORT, () => {
  console.log(`🚀 Server started on port ${process.env.PORT}`);
});
