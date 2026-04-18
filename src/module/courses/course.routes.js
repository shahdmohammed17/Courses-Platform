import { Router } from "express";
import {
  createCourse,
  deleteCourse,
  getAllCourses,
  getCourseById,
  getMyCourses,
  updateCourse,
} from "./course.controller.js";
import { authenticate, authorize } from "../../common/middleware/auth.js";
import { validate } from "../../common/utils/validation.js";
import {
  createCourseSchema,
  updateCourseSchema,
} from "./course.validation.js";
import upload from "../../common/utils/multer.js";

const router = Router();

// public
router.get("/", getAllCourses);
router.get("/:id", getCourseById);

// teacher only
router.post(
  "/",
  authenticate,
  authorize("teacher"),
  upload.single("thumbnail"),
  validate(createCourseSchema),
  createCourse
);

router.put(
  "/:id",
  authenticate,
  authorize("teacher"),
  upload.single("thumbnail"),
  validate(updateCourseSchema),
  updateCourse
);

router.delete(
  "/:id",
  authenticate,
  authorize("teacher"),
  deleteCourse
);

router.get(
  "/my",
  authenticate,
  authorize("teacher"),
  getMyCourses
);

export default router;