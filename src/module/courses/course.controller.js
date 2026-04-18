import {
  createCourseService,
  deleteCourseService,
  getAllCoursesService,
  getCourseByIdService,
  getMyCoursesService,
  updateCourseService,
} from "./course.service.js";

export const createCourse = async (req, res, next) => {
  try {
    const result = await createCourseService(req);
    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
};

export const getAllCourses = async (req, res, next) => {
  try {
    const result = await getAllCoursesService(req);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export const getCourseById = async (req, res, next) => {
  try {
    const result = await getCourseByIdService(req.params.id);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export const updateCourse = async (req, res, next) => {
  try {
    const result = await updateCourseService(req);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export const deleteCourse = async (req, res, next) => {
  try {
    const result = await deleteCourseService(req);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export const getMyCourses = async (req, res, next) => {
  try {
    const result = await getMyCoursesService(req.user._id);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};