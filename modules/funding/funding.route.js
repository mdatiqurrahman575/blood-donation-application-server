import express from 'express';
import { FundingControllers } from './funding.controller.js';
import { verifyToken } from '../../middlewares/auth.middleware.js';

const router = express.Router();

// Protected Routes (Logged-in users)
router.post('/init', verifyToken, FundingControllers.initPayment);
router.get('/', verifyToken, FundingControllers.getAllFundings);

// SSLCommerz Callback Routes (Public for payment gateway server)
router.post('/success/:tranId', FundingControllers.paymentSuccess);
router.get('/success/:tranId', FundingControllers.paymentSuccess);

router.post('/fail/:tranId', FundingControllers.paymentFail);
router.get('/fail/:tranId', FundingControllers.paymentFail);

router.post('/cancel/:tranId', FundingControllers.paymentCancel);
router.get('/cancel/:tranId', FundingControllers.paymentCancel);

export const FundingRoutes = router;
