import { Router } from "express";
import {
  getMyEnrollments,
  subscribeToCourse,
} from "./enrollment.controller.js";
import { authenticate, authorize } from "../../common/middleware/auth.js";
import { validate } from "../../common/utils/validation.js";
import { subscribeSchema } from "./enrollment.validation.js";

const router = Router();

router.post(
  "/courses/:id/subscribe",
  authenticate,
  authorize("student"),
  validate(subscribeSchema),
  subscribeToCourse
);

router.get(
  "/enrollments/my",
  authenticate,
  authorize("student"),
  getMyEnrollments
);

export default router;