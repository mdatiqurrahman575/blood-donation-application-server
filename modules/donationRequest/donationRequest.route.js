import express from 'express';
import { DonationRequestControllers } from './donationRequest.controller.js';
import { verifyToken, verifyRole } from '../../middlewares/auth.middleware.js';

const router = express.Router();

// Public Route (Pending requests list)
router.get('/', DonationRequestControllers.getAllDonationRequests);

// Protected Routes (Logged-in Users)
router.post('/', verifyToken, DonationRequestControllers.createDonationRequest);
router.get('/my-requests/:email', verifyToken, DonationRequestControllers.getMyDonationRequests);
router.get('/:id', verifyToken, DonationRequestControllers.getSingleDonationRequest);

// Status Update (Donor, Volunteer, Admin all can update status)
router.patch('/status/:id', verifyToken, DonationRequestControllers.updateDonationStatus);

// Edit & Delete (Only Donor and Admin allowed; Volunteer restricted)
router.patch('/:id', verifyToken, verifyRole('donor', 'admin'), DonationRequestControllers.updateDonationRequest);
router.delete('/:id', verifyToken, verifyRole('donor', 'admin'), DonationRequestControllers.deleteDonationRequest);

export const DonationRequestRoutes = router;
