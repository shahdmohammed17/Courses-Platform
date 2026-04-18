import {
  getMyEnrollmentsService,
  subscribeToCourseService,
} from "./enrollment.service.js";

export const subscribeToCourse = async (req, res, next) => {
  try {
    const result = await subscribeToCourseService(req);
    return res.status(201).json(result);
  } catch (error) {
    next(error);
  }
};

export const getMyEnrollments = async (req, res, next) => {
  try {
    const result = await getMyEnrollmentsService(req.user._id);
    return res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};