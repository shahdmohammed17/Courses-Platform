import User from "../users/user.model.js";
import Course from "../courses/course.model.js";
import Transaction from "../transactions/transaction.model.js";

export const getAdminStatsService = async () => {
  const totalUsers = await User.countDocuments();
  const totalCourses = await Course.countDocuments();
  const totalTransactions = await Transaction.countDocuments();

  const revenueResult = await Transaction.aggregate([
    { $match: { status: "success" } },
    {
      $group: {
        _id: null,
        totalRevenue: { $sum: "$amount" },
      },
    },
  ]);

  const totalRevenue = revenueResult.length ? revenueResult[0].totalRevenue : 0;

  return {
    totalUsers,
    totalCourses,
    totalTransactions,
    totalRevenue,
  };
};