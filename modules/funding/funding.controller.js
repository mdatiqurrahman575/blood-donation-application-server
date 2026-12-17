import { FundingServices } from './funding.service.js';

const initPayment = async (req, res) => {
  try {
    const gatewayUrl = await FundingServices.initiateFundingPayment(req.body);
    res.status(200).json({
      success: true,
      message: 'Payment session initiated successfully',
      url: gatewayUrl,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to initiate payment',
    });
  }
};

const paymentSuccess = async (req, res) => {
  try {
    const { tranId } = req.params;
    await FundingServices.handlePaymentSuccess(tranId);
    res.redirect(`${process.env.CLIENT_URL}/funding?status=success&tranId=${tranId}`);
  } catch (error) {
    res.redirect(`${process.env.CLIENT_URL}/funding?status=error`);
  }
};

const paymentFail = async (req, res) => {
  try {
    const { tranId } = req.params;
    await FundingServices.handlePaymentFailure(tranId, 'failed');
    res.redirect(`${process.env.CLIENT_URL}/funding?status=failed`);
  } catch (error) {
    res.redirect(`${process.env.CLIENT_URL}/funding?status=error`);
  }
};

const paymentCancel = async (req, res) => {
  try {
    const { tranId } = req.params;
    await FundingServices.handlePaymentFailure(tranId, 'canceled');
    res.redirect(`${process.env.CLIENT_URL}/funding?status=canceled`);
  } catch (error) {
    res.redirect(`${process.env.CLIENT_URL}/funding?status=error`);
  }
};

const getAllFundings = async (req, res) => {
  try {
    const result = await FundingServices.getAllFundingsFromDB();
    res.status(200).json({
      success: true,
      message: 'Funding history retrieved successfully',
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to retrieve funding history',
    });
  }
};

export const FundingControllers = {
  initPayment,
  paymentSuccess,
  paymentFail,
  paymentCancel,
  getAllFundings,
};
