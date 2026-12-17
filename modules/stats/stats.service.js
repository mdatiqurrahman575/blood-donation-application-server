import { User } from '../user/user.model.js';
import { Funding } from '../funding/funding.model.js';
import { DonationRequest } from '../donationRequest/donationRequest.model.js';

const getDashboardStatsFromDB = async () => {
  // 1. Total Donors Count
  const totalDonors = await User.countDocuments({ role: 'donor' });

  // 2. Total Blood Donation Requests Count
  const totalRequests = await DonationRequest.countDocuments();

  // 3. Total Paid Funding Amount
  const fundingAggregation = await Funding.aggregate([
    { $match: { paymentStatus: 'paid' } },
    { $group: { _id: null, totalAmount: { $sum: '$amount' } } },
  ]);
  const totalFunding = fundingAggregation.length > 0 ? fundingAggregation[0].totalAmount : 0;

  // 4. Daily Donation Requests (Last 7 days for Chart)
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

  const dailyRequests = await DonationRequest.aggregate([
    { $match: { createdAt: { $gte: sevenDaysAgo } } },
    {
      $group: {
        _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
        count: { $sum: 1 },
      },
    },
    { $sort: { _id: 1 } },
  ]);

  // 5. Weekly Donation Requests (Last 4 weeks for Chart)
  const fourWeeksAgo = new Date();
  fourWeeksAgo.setDate(fourWeeksAgo.getDate() - 28);

  const weeklyRequests = await DonationRequest.aggregate([
    { $match: { createdAt: { $gte: fourWeeksAgo } } },
    {
      $group: {
        _id: { $isoWeek: '$createdAt' },
        count: { $sum: 1 },
      },
    },
    { $sort: { _id: 1 } },
  ]);

  // 6. Monthly Donation Requests (Current Year for Chart)
  const monthlyRequests = await DonationRequest.aggregate([
    {
      $group: {
        _id: { $dateToString: { format: '%Y-%m', date: '$createdAt' } },
        count: { $sum: 1 },
      },
    },
    { $sort: { _id: 1 } },
  ]);

  return {
    totalDonors,
    totalFunding,
    totalRequests,
    charts: {
      daily: dailyRequests.map((item) => ({ label: item._id, requests: item.count })),
      weekly: weeklyRequests.map((item) => ({ label: `Week ${item._id}`, requests: item.count })),
      monthly: monthlyRequests.map((item) => ({ label: item._id, requests: item.count })),
    },
  };
};

export const StatsServices = {
  getDashboardStatsFromDB,
};
