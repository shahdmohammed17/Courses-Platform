import { Router } from "express";
import {
  createSession,
  deleteSession,
  getCourseSessions,
  getSessionById,
  servePdf,
  streamVideo,
  updateSession,
} from "./session.controller.js";
import { authenticate, authorize } from "../../common/middleware/auth.js";
import upload from "../../common/utils/multer.js";
import { validate } from "../../common/utils/validation.js";
import {
  createSessionSchema,
  updateSessionSchema,
} from "./session.validation.js";

const router = Router();

router.post(
  "/courses/:courseId/sessions",
  authenticate,
  authorize("teacher"),
  upload.single("file"),
  validate(createSessionSchema),
  createSession
);

router.get("/courses/:courseId/sessions", getCourseSessions);


router.get("/sessions/:id", getSessionById);

router.put(
  "/sessions/:id",
  authenticate,
  authorize("teacher"),
  upload.single("file"),
  validate(updateSessionSchema),
  updateSession
);

router.delete(
  "/sessions/:id",
  authenticate,
  authorize("teacher"),
  deleteSession
);

router.get(
  "/sessions/:id/stream",
  authenticate,
  authorize("student"),
  streamVideo
);

router.get(
  "/sessions/:id/pdf",
  authenticate,
  authorize("student"),
  servePdf
);

export default router;