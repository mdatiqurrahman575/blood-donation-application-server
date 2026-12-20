
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import mongoose from "mongoose";
import { AuthRoutes } from "./modules/auth/auth.route.js";
import { UserRoutes } from "./modules/user/user.route.js";
import { DonationRequestRoutes } from "./modules/donationRequest/donationRequest.route.js";
import { FundingRoutes } from "./modules/funding/funding.route.js";
import { StatsRoutes } from "./modules/stats/stats.route.js";
import { ChatbotRoutes } from "./modules/chatbot/chatbot.route.js";

const app = express();

app.use(
  cors({
    origin: function (origin, callback) {
      callback(null, true);
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Ensure MongoDB connects before every serverless request on Vercel
app.use(async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      await mongoose.connect(process.env.MONGODB_URI, {
        dbName: "bloodDonationDB",
      });
    }
    next();
  } catch (err) {
    console.error("MongoDB Connection Error:", err);
    res
      .status(500)
      .json({ success: false, message: "Database connection failed" });
  }
});

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Blood Donation Server is running smoothly!",
  });
});

app.use("/api/auth", AuthRoutes);
app.use("/api/users", UserRoutes);
app.use("/api/donation-requests", DonationRequestRoutes);
app.use("/api/funding", FundingRoutes);
app.use("/api/stats", StatsRoutes);
app.use("/api/chatbot", ChatbotRoutes);

export default app;
