// import express from 'express';
// import jwt from 'jsonwebtoken';
// import { User } from '../user/user.model.js';

// const router = express.Router();

// // Generate JWT Token
// router.post('/jwt', async (req, res) => {
//   try {
//     const { email } = req.body;
//     const user = await User.findOne({ email });

//     if (!user) {
//       return res.status(404).json({
//         success: false,
//         message: 'User not found in database',
//       });
//     }

//     const token = jwt.sign(
//       { email: user.email, role: user.role },
//       process.env.JWT_ACCESS_SECRET,
//       { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
//     );

//     res
//       .cookie('accessToken', token, {
//         httpOnly: true,
//         secure: process.env.NODE_ENV === 'production',
//         sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
//       })
//       .status(200)
//       .json({
//         success: true,
//         token,
//         role: user.role,
//         status: user.status,
//       });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message || 'Failed to generate token',
//     });
//   }
// });

// // Clear JWT Cookie on Logout
// router.post('/logout', (req, res) => {
//   res
//     .clearCookie('accessToken', {
//       httpOnly: true,
//       secure: process.env.NODE_ENV === 'production',
//       sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
//     })
//     .status(200)
//     .json({
//       success: true,
//       message: 'Logged out successfully',
//     });
// });

// export const AuthRoutes = router;

import express from "express";
import jwt from "jsonwebtoken";
import { User } from "../user/user.model.js";

const router = express.Router();

// Generate JWT Token
router.post("/jwt", async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found in database",
      });
    }

    const token = jwt.sign(
      { email: user.email, role: user.role },
      process.env.JWT_ACCESS_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "7d" },
    );

    res
      .cookie("blood_access_token", token, {
        httpOnly: true,
        secure: true,
        sameSite: "none",
      })
      .status(200)
      .json({
        success: true,
        token,
        role: user.role,
        status: user.status,
      });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Failed to generate token",
    });
  }
});

// Clear JWT Cookie on Logout
router.post("/logout", (req, res) => {
  res
    .clearCookie("blood_access_token", {
      httpOnly: true,
      secure: true,
      sameSite: "none",
    })
    .status(200)
    .json({
      success: true,
      message: "Logged out successfully",
    });
});

export const AuthRoutes = router;
