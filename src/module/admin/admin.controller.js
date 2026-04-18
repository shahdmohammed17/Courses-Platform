import { getAdminStatsService } from "./admin.service.js";

export const getAdminStats = async (req, res, next) => {
  try {
    const result = await getAdminStatsService();
    return res.status(200).json({
      message: "Admin stats fetched successfully",
      stats: result,
    });
  } catch (error) {
    next(error);
  }
};