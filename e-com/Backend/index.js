import express from "express";
import dotenv from "dotenv";
import connectToMongo from "./database/db.js";
import orderRoute from "./routes/orderRoute.js";
import cors from "cors";
import cookieParser from "cookie-parser";

dotenv.config();

const app = express();

// Middleware
app.use(cors({ origin: process.env.CORS_ORIGIN, credentials: true }));
app.use(express.json());
app.use(cookieParser());

// Routes
app.use("/api/order", orderRoute);

// Connect MongoDB & start server
connectToMongo()
  .then(() => {
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`Server running at port: ${PORT}`));
  })
  .catch(err => console.log("MongoDB connection failed:", err));