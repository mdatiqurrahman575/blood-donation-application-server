// import express from 'express';
// import { UserControllers } from './user.controller.js';
// import { verifyToken, verifyRole } from '../../middlewares/auth.middleware.js';

// const router = express.Router();

// // Public Routes
// router.post('/', UserControllers.createUser);
// router.get('/search', UserControllers.searchDonors);

// // Protected Routes (Logged-in Users)
// router.get('/:email', verifyToken, UserControllers.getSingleUser);
// router.patch('/profile/:email', verifyToken, UserControllers.updateUserProfile);

// // Admin Only Routes
// router.get('/', verifyToken, verifyRole('admin'), UserControllers.getAllUsers);
// router.patch('/admin/:id', verifyToken, verifyRole('admin'), UserControllers.updateUserRoleOrStatus);

// export const UserRoutes = router;

import express from "express";
import { UserControllers } from "./user.controller.js";
import { verifyToken, verifyRole } from "../../middlewares/auth.middleware.js";

const router = express.Router();

// Public Routes
router.post("/", UserControllers.createUser);
router.get("/search", UserControllers.searchDonors);

// Protected Routes (Logged-in Users)
router.get("/:email", verifyToken, UserControllers.getSingleUser);
router.patch("/profile/:email", verifyToken, UserControllers.updateUserProfile);

// Admin Only Routes
router.get("/", verifyToken, verifyRole("admin"), UserControllers.getAllUsers);
router.patch(
  "/admin/:id",
  verifyToken,
  verifyRole("admin"),
  UserControllers.updateUserRoleOrStatus,
);
router.delete(
  "/admin/:id",
  verifyToken,
  verifyRole("admin"),
  UserControllers.deleteUser,
);

export const UserRoutes = router;
