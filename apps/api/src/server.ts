import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";

import authRoutes from "./routes/auth.routes";

import adminAuthRoutes from "./routes/adminAuth.routes";
import adminProductRoutes from "./routes/adminProduct.routes";
import brandRoutes from "./routes/brand.routes";
import categoryRoutes from "./routes/category.routes";
import blogRoutes from "./routes/adminBlog.routes";
import userBlogRoutes from "./routes/userBlog.routes";
import adminOrderRoutes from "./routes/adminOrder.routes"

import UserOrderRoutes from "./routes/userOrder.routes";


dotenv.config();

const app = express();
app.use(express.json());
app.use(cookieParser());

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
app.use("/api/admin", adminAuthRoutes);
app.use("/api/admin/products", adminProductRoutes);

app.use("/api/brands", brandRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/admin/blogs", blogRoutes);
app.use("/api/blogs", userBlogRoutes)
app.use("/api/admin/orders", adminOrderRoutes);

app.use("/api/orders", UserOrderRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
