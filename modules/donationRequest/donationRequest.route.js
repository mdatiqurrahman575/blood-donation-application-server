import express from 'express';
import { DonationRequestControllers } from './donationRequest.controller.js';

const router = express.Router();

router.post('/', DonationRequestControllers.createDonationRequest);
router.get('/', DonationRequestControllers.getAllDonationRequests);
router.get('/my-requests/:email', DonationRequestControllers.getMyDonationRequests);
router.get('/:id', DonationRequestControllers.getSingleDonationRequest);
router.patch('/:id', DonationRequestControllers.updateDonationRequest);
router.patch('/status/:id', DonationRequestControllers.updateDonationStatus);
router.delete('/:id', DonationRequestControllers.deleteDonationRequest);

export const DonationRequestRoutes = router;
