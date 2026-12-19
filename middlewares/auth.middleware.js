// import jwt from 'jsonwebtoken';
// import { User } from '../modules/user/user.model.js';

// // Verify JWT Token (Header Bearer token or Cookie)
// export const verifyToken = async (req, res, next) => {
//   try {
//     const authHeader = req.headers.authorization;
//     const token =
//       (authHeader && authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : null) ||
//       req.cookies?.accessToken;

//     if (!token) {
//       return res.status(401).json({
//         success: false,
//         message: 'Unauthorized access! No token provided.',
//       });
//     }

//     const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);
//     const user = await User.findOne({ email: decoded.email });

//     if (!user) {
//       return res.status(401).json({
//         success: false,
//         message: 'Unauthorized access! User not found.',
//       });
//     }

//     req.user = user;
//     next();
//   } catch (error) {
//     return res.status(401).json({
//       success: false,
//       message: 'Unauthorized access! Invalid or expired token.',
//     });
//   }
// };

// // Verify Specific Roles (e.g., verifyRole('admin'), verifyRole('admin', 'volunteer'))
// export const verifyRole = (...allowedRoles) => {
//   return (req, res, next) => {
//     if (!req.user || !allowedRoles.includes(req.user.role)) {
//       return res.status(403).json({
//         success: false,
//         message: 'Forbidden access! You do not have permission for this action.',
//       });
//     }
//     next();
//   };
// };

import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

export const verifyToken = async (req, res, next) => {
  try {
    let token = req.cookies?.blood_access_token;

    if (!token && req.headers.authorization?.startsWith("Bearer ")) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized access! No token provided.",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);
    const user = await User.findOne({ email: decoded.email });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized! User not found.",
      });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized! Invalid or expired token.",
    });
  }
};

export const verifyAdmin = (req, res, next) => {
  if (req.user?.role !== "admin") {
    return res.status(403).json({
      success: false,
      message: "Forbidden! Admin access required.",
    });
  }
  next();
};

export const verifyAdminOrVolunteer = (req, res, next) => {
  if (req.user?.role !== "admin" && req.user?.role !== "volunteer") {
    return res.status(403).json({
      success: false,
      message: "Forbidden! Admin or Volunteer access required.",
    });
  }
  next();
};
