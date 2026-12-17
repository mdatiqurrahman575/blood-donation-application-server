import { StatsServices } from './stats.service.js';

const getDashboardStats = async (req, res) => {
  try {
    const result = await StatsServices.getDashboardStatsFromDB();
    res.status(200).json({
      success: true,
      message: 'Dashboard statistics retrieved successfully',
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch dashboard statistics',
    });
  }
};

export const StatsControllers = {
  getDashboardStats,
};
