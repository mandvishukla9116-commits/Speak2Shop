import express from "express";
import cors from "cors";

import { getRecommendations } from "../src/controllers/productController.js";
import authRoutes from "./routes/authRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import productRoutes from "./routes/productRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Speak2Shop backend is running." });
});

app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);
app.get("/api/recommendations", getRecommendations);

app.use((error, req, res, next) => {
  if (error && error.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON payload." });
  }

  if (error) {
    console.error(error);
    return res.status(500).json({ message: "Something went wrong on the server." });
  }

  return next();
});

export default app;
