import { DonationRequest } from './donationRequest.model.js';
import { User } from '../user/user.model.js';

// Create donation request (only active users allowed)
const createDonationRequestIntoDB = async (payload) => {
  const user = await User.findOne({ email: payload.requesterEmail });
  if (!user) {
    throw new Error('Requester user not found!');
  }
  if (user.status === 'blocked') {
    throw new Error('Blocked users are not allowed to create donation requests!');
  }

  const result = await DonationRequest.create({
    ...payload,
    donationStatus: 'pending',
  });
  return result;
};

// Get all donation requests (with status filter & pagination for Admin/Volunteer/Public)
const getAllDonationRequestsFromDB = async (query) => {
  const filter = {};
  if (query.status) {
    filter.donationStatus = query.status;
  }

  const page = Number(query.page) || 1;
  const limit = Number(query.limit) || 10;
  const skip = (page - 1) * limit;

  const result = await DonationRequest.find(filter)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const total = await DonationRequest.countDocuments(filter);

  return {
    data: result,
    meta: {
      page,
      limit,
      total,
      totalPage: Math.ceil(total / limit),
    },
  };
};

// Get my donation requests by email (with status filter, pagination & recent limit)
const getMyDonationRequestsFromDB = async (email, query) => {
  const filter = { requesterEmail: email };
  if (query.status) {
    filter.donationStatus = query.status;
  }

  const page = Number(query.page) || 1;
  const limit = Number(query.limit) || 10;
  const skip = (page - 1) * limit;

  const result = await DonationRequest.find(filter)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const total = await DonationRequest.countDocuments(filter);

  return {
    data: result,
    meta: {
      page,
      limit,
      total,
      totalPage: Math.ceil(total / limit),
    },
  };
};

// Get single donation request details by ID
const getSingleDonationRequestFromDB = async (id) => {
  const result = await DonationRequest.findById(id);
  return result;
};

// Update donation request details (Edit form)
const updateDonationRequestInDB = async (id, payload) => {
  const result = await DonationRequest.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  });
  return result;
};

// Confirm donation (pending -> inprogress with donor info) or update status (done/canceled)
const updateDonationStatusInDB = async (id, payload) => {
  const result = await DonationRequest.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  });
  return result;
};

// Delete donation request
const deleteDonationRequestFromDB = async (id) => {
  const result = await DonationRequest.findByIdAndDelete(id);
  return result;
};

export const DonationRequestServices = {
  createDonationRequestIntoDB,
  getAllDonationRequestsFromDB,
  getMyDonationRequestsFromDB,
  getSingleDonationRequestFromDB,
  updateDonationRequestInDB,
  updateDonationStatusInDB,
  deleteDonationRequestFromDB,
};
