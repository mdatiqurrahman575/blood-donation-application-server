import express from 'express';
import { UserControllers } from './user.controller.js';

const router = express.Router();

router.post('/', UserControllers.createUser);
router.get('/', UserControllers.getAllUsers);
router.get('/search', UserControllers.searchDonors);
router.get('/:email', UserControllers.getSingleUser);
router.patch('/profile/:email', UserControllers.updateUserProfile);
router.patch('/admin/:id', UserControllers.updateUserRoleOrStatus);

export const UserRoutes = router;
