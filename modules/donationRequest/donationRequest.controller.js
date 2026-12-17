import { DonationRequestServices } from './donationRequest.service.js';

const createDonationRequest = async (req, res) => {
  try {
    const result = await DonationRequestServices.createDonationRequestIntoDB(req.body);
    res.status(201).json({
      success: true,
      message: 'Donation request created successfully',
      data: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to create donation request',
    });
  }
};

const getAllDonationRequests = async (req, res) => {
  try {
    const result = await DonationRequestServices.getAllDonationRequestsFromDB(req.query);
    res.status(200).json({
      success: true,
      message: 'Donation requests retrieved successfully',
      meta: result.meta,
      data: result.data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch donation requests',
    });
  }
};

const getMyDonationRequests = async (req, res) => {
  try {
    const { email } = req.params;
    const result = await DonationRequestServices.getMyDonationRequestsFromDB(email, req.query);
    res.status(200).json({
      success: true,
      message: 'My donation requests retrieved successfully',
      meta: result.meta,
      data: result.data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch user donation requests',
    });
  }
};

const getSingleDonationRequest = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await DonationRequestServices.getSingleDonationRequestFromDB(id);
    res.status(200).json({
      success: true,
      message: 'Donation request details retrieved successfully',
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch donation request details',
    });
  }
};

const updateDonationRequest = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await DonationRequestServices.updateDonationRequestInDB(id, req.body);
    res.status(200).json({
      success: true,
      message: 'Donation request updated successfully',
      data: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to update donation request',
    });
  }
};

const updateDonationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await DonationRequestServices.updateDonationStatusInDB(id, req.body);
    res.status(200).json({
      success: true,
      message: 'Donation status updated successfully',
      data: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to update donation status',
    });
  }
};

const deleteDonationRequest = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await DonationRequestServices.deleteDonationRequestFromDB(id);
    res.status(200).json({
      success: true,
      message: 'Donation request deleted successfully',
      data: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to delete donation request',
    });
  }
};

export const DonationRequestControllers = {
  createDonationRequest,
  getAllDonationRequests,
  getMyDonationRequests,
  getSingleDonationRequest,
  updateDonationRequest,
  updateDonationStatus,
  deleteDonationRequest,
};
