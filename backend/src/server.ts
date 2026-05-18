import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import authRoutes from "./routes/authRoutes";
import leadRoutes from "./routes/leadRoutes";

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/smartleads")
.then(() => console.log("MongoDB Connected"));

app.use("/api/auth", authRoutes);
app.use("/api/leads", leadRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});