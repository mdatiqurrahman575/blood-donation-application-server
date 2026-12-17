import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { UserRoutes } from './modules/user/user.route.js';
import { DonationRequestRoutes } from './modules/donationRequest/donationRequest.route.js';
import { AuthRoutes } from './modules/auth/auth.route.js';
import { FundingRoutes } from './modules/funding/funding.route.js';
import { StatsRoutes } from './modules/stats/stats.route.js';
import { ChatbotRoutes } from './modules/chatbot/chatbot.route.js';






const app = express();

// Middlewares
app.use(
  cors({
    origin: [
      'http://localhost:3000',
      process.env.CLIENT_URL,
    ].filter(Boolean),
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

// Application Routes
app.use('/api/users', UserRoutes);
app.use('/api/donation-requests', DonationRequestRoutes);
app.use('/api/auth', AuthRoutes);
app.use('/api/funding', FundingRoutes);
app.use('/api/stats', StatsRoutes);
app.use('/api/chatbot', ChatbotRoutes);






// Health Check Route
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Blood Donation Server is running smoothly!'
  });
});


app.use(
  cors({
    origin: [
      'http://localhost:3000',
      process.env.CLIENT_URL,
    ].filter(Boolean),
    credentials: true,
  })
);


// 404 Not Found Handler
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.originalUrl}`,
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
});


export default app;
