// import { UserServices } from './user.service.js';

// const createUser = async (req, res) => {
//   try {
//     const result = await UserServices.createUserIntoDB(req.body);
//     res.status(201).json({
//       success: true,
//       message: 'User registered successfully',
//       data: result,
//     });
//   } catch (error) {
//     res.status(400).json({
//       success: false,
//       message: error.message || 'Failed to register user',
//     });
//   }
// };

// const getAllUsers = async (req, res) => {
//   try {
//     const result = await UserServices.getAllUsersFromDB(req.query);
//     res.status(200).json({
//       success: true,
//       message: 'Users retrieved successfully',
//       data: result,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message || 'Failed to fetch users',
//     });
//   }
// };

// const getSingleUser = async (req, res) => {
//   try {
//     const { email } = req.params;
//     const result = await UserServices.getSingleUserByEmailFromDB(email);
//     res.status(200).json({
//       success: true,
//       message: 'User profile retrieved successfully',
//       data: result,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message || 'Failed to fetch user profile',
//     });
//   }
// };

// const searchDonors = async (req, res) => {
//   try {
//     const result = await UserServices.searchDonorsFromDB(req.query);
//     res.status(200).json({
//       success: true,
//       message: 'Donors retrieved successfully',
//       data: result,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message || 'Failed to search donors',
//     });
//   }
// };

// const updateUserProfile = async (req, res) => {
//   try {
//     const { email } = req.params;
//     const result = await UserServices.updateUserProfileInDB(email, req.body);
//     res.status(200).json({
//       success: true,
//       message: 'Profile updated successfully',
//       data: result,
//     });
//   } catch (error) {
//     res.status(400).json({
//       success: false,
//       message: error.message || 'Failed to update profile',
//     });
//   }
// };

// const updateUserRoleOrStatus = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const result = await UserServices.updateUserRoleOrStatusInDB(id, req.body);
//     res.status(200).json({
//       success: true,
//       message: 'User status/role updated successfully',
//       data: result,
//     });
//   } catch (error) {
//     res.status(400).json({
//       success: false,
//       message: error.message || 'Failed to update user',
//     });
//   }
// };

// export const UserControllers = {
//   createUser,
//   getAllUsers,
//   getSingleUser,
//   searchDonors,
//   updateUserProfile,
//   updateUserRoleOrStatus,
// };

import { UserServices } from "./user.service.js";

const createUser = async (req, res) => {
  try {
    const result = await UserServices.createUserIntoDB(req.body);
    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || "Failed to register user",
    });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const result = await UserServices.getAllUsersFromDB(req.query);
    res.status(200).json({
      success: true,
      message: "Users retrieved successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch users",
    });
  }
};

const getSingleUser = async (req, res) => {
  try {
    const { email } = req.params;
    const result = await UserServices.getSingleUserByEmailFromDB(email);
    res.status(200).json({
      success: true,
      message: "User profile retrieved successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch user profile",
    });
  }
};

const searchDonors = async (req, res) => {
  try {
    const result = await UserServices.searchDonorsFromDB(req.query);
    res.status(200).json({
      success: true,
      message: "Donors retrieved successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Failed to search donors",
    });
  }
};

const updateUserProfile = async (req, res) => {
  try {
    const { email } = req.params;
    const result = await UserServices.updateUserProfileInDB(email, req.body);
    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || "Failed to update profile",
    });
  }
};

const updateUserRoleOrStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await UserServices.updateUserRoleOrStatusInDB(id, req.body);
    res.status(200).json({
      success: true,
      message: "User status/role updated successfully",
      data: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || "Failed to update user",
    });
  }
};

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await UserServices.deleteUserFromDB(id);
    res.status(200).json({
      success: true,
      message: "User deleted successfully",
      data: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || "Failed to delete user",
    });
  }
};

export const UserControllers = {
  createUser,
  getAllUsers,
  getSingleUser,
  searchDonors,
  updateUserProfile,
  updateUserRoleOrStatus,
  deleteUser,
};
