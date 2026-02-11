import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";

import authRoutes from "./routes/auth.routes";

dotenv.config();

const app = express();
app.use(express.json());

// CORS
app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "http://localhost:3001",
      "http://magikpro.local:3000",
      "http://nutrinative.local:3000",
      "http://magikpro.local:3001",
      "http://nutrinative.local:3001",
    ],
    credentials: true,
  })
);


mongoose
  .connect(process.env.MONGO_URI!)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("Mongo Error", err));


app.get("/", (_, res) => {
  res.send("🚀 MagikPro API Running");
});

app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
