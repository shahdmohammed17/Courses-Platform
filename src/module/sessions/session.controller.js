import {
  createSessionService,
  deleteSessionService,
  getCourseSessionsService,
  getSessionByIdService,
  servePdfService,
  streamVideoService,
  updateSessionService,
} from "./session.service.js";

export const createSession = async (req, res, next) => {
  try {
    const result = await createSessionService(req);
    return res.status(201).json(result);
  } catch (error) {
    next(error);
  }
};

export const getCourseSessions = async (req, res, next) => {
  try {
    const result = await getCourseSessionsService(req.params.courseId);
    return res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export const getSessionById = async (req, res, next) => {
  try {
    const result = await getSessionByIdService(req.params.id);
    return res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export const updateSession = async (req, res, next) => {
  try {
    const result = await updateSessionService(req);
    return res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export const deleteSession = async (req, res, next) => {
  try {
    const result = await deleteSessionService(req);
    return res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export const streamVideo = async (req, res, next) => {
  try {
    await streamVideoService(req, res);
  } catch (error) {
    next(error);
  }
};

export const servePdf = async (req, res, next) => {
  try {
    await servePdfService(req, res);
  } catch (error) {
    next(error);
  }
};