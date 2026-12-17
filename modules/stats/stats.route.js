import express from 'express';
import { StatsControllers } from './stats.controller.js';
import { verifyToken, verifyRole } from '../../middlewares/auth.middleware.js';

const router = express.Router();

router.get('/', verifyToken, verifyRole('admin', 'volunteer'), StatsControllers.getDashboardStats);

export const StatsRoutes = router;
