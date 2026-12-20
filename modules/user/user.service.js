// import { User } from './user.model.js';

// // Create or update user on registration
// const createUserIntoDB = async (userData) => {
//   const existingUser = await User.findOne({ email: userData.email });
//   if (existingUser) {
//     throw new Error('User with this email already exists!');
//   }
//   const result = await User.create(userData);
//   return result;
// };

// // Get all users (with optional status filter for Admin)
// const getAllUsersFromDB = async (query) => {
//   const filter = {};
//   if (query.status) {
//     filter.status = query.status;
//   }
//   const result = await User.find(filter).sort({ createdAt: -1 });
//   return result;
// };

// // Get single user by email
// const getSingleUserByEmailFromDB = async (email) => {
//   const result = await User.findOne({ email });
//   return result;
// };

// // Search active donors (Public Search Page)
// const searchDonorsFromDB = async (query) => {
//   const filter = {
//     role: 'donor',
//     status: 'active',
//   };
//   if (query.bloodGroup) filter.bloodGroup = query.bloodGroup;
//   if (query.district) filter.district = query.district;
//   if (query.upazila) filter.upazila = query.upazila;

//   const result = await User.find(filter).select('-__v');
//   return result;
// };

// // Update user profile (excluding email & role)
// const updateUserProfileInDB = async (email, payload) => {
//   const { email: ignoredEmail, role: ignoredRole, status: ignoredStatus, ...updateData } = payload;
//   const result = await User.findOneAndUpdate({ email }, updateData, {
//     new: true,
//     runValidators: true,
//   });
//   return result;
// };

// // Admin: Update user status (active/blocked) or role (donor/volunteer/admin)
// const updateUserRoleOrStatusInDB = async (id, payload) => {
//   const result = await User.findByIdAndUpdate(id, payload, {
//     new: true,
//     runValidators: true,
//   });
//   return result;
// };

// export const UserServices = {
//   createUserIntoDB,
//   getAllUsersFromDB,
//   getSingleUserByEmailFromDB,
//   searchDonorsFromDB,
//   updateUserProfileInDB,
//   updateUserRoleOrStatusInDB,
// };

import { User } from "./user.model.js";

// Create or update user on registration
const createUserIntoDB = async (userData) => {
  const existingUser = await User.findOne({ email: userData.email });
  if (existingUser) {
    throw new Error("User with this email already exists!");
  }
  const result = await User.create(userData);
  return result;
};

// Get all users (with optional status filter for Admin)
const getAllUsersFromDB = async (query) => {
  const filter = {};
  if (query.status) {
    filter.status = query.status;
  }
  const result = await User.find(filter).sort({ createdAt: -1 });
  return result;
};

// Get single user by email
const getSingleUserByEmailFromDB = async (email) => {
  const result = await User.findOne({ email });
  return result;
};

// Search active donors (Public Search Page)
const searchDonorsFromDB = async (query) => {
  const filter = {
    role: "donor",
    status: "active",
  };
  if (query.bloodGroup) filter.bloodGroup = query.bloodGroup;
  if (query.district) filter.district = query.district;
  if (query.upazila) filter.upazila = query.upazila;

  const result = await User.find(filter).select("-__v");
  return result;
};

// Update user profile (excluding email & role)
const updateUserProfileInDB = async (email, payload) => {
  const {
    email: ignoredEmail,
    role: ignoredRole,
    status: ignoredStatus,
    ...updateData
  } = payload;
  const result = await User.findOneAndUpdate({ email }, updateData, {
    new: true,
    runValidators: true,
  });
  return result;
};

// Admin: Update user status (active/blocked) or role (donor/volunteer/admin)
const updateUserRoleOrStatusInDB = async (id, payload) => {
  const result = await User.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  });
  return result;
};

// Admin: Delete a user from DB
const deleteUserFromDB = async (id) => {
  const result = await User.findByIdAndDelete(id);
  return result;
};

export const UserServices = {
  createUserIntoDB,
  getAllUsersFromDB,
  getSingleUserByEmailFromDB,
  searchDonorsFromDB,
  updateUserProfileInDB,
  updateUserRoleOrStatusInDB,
  deleteUserFromDB,
};
