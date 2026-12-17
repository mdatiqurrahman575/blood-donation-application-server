import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { UserRoutes } from './modules/user/user.route.js';

const app = express();

// Middlewares
app.use(cors({
  origin: ['http://localhost:3000'],
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());

// Application Routes
app.use('/api/users', UserRoutes);

// Health Check Route
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Blood Donation Server is running smoothly!'
  });
});

export default app;
