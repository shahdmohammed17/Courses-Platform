import { Router } from "express";
import {
  addQuestion,
  deleteQuestion,
  getSessionQuestions,
  submitQuiz,
  updateQuestion,
} from "./question.controller.js";
import { authenticate, authorize } from "../../common/middleware/auth.js";
import { validate } from "../../common/utils/validation.js";
import {
  addQuestionSchema,
  submitQuizSchema,
  updateQuestionSchema,
} from "./question.validation.js";

const router = Router();


router.post(
  "/sessions/:sessionId/questions",
  authenticate,
  authorize("teacher"),
  validate(addQuestionSchema),
  addQuestion
);

router.get(
  "/sessions/:sessionId/questions",
  authenticate,
  authorize("teacher", "student"),
  getSessionQuestions
);

router.post(
  "/sessions/:sessionId/submit",
  authenticate,
  authorize("student"),
  validate(submitQuizSchema),
  submitQuiz
);


router.put(
  "/questions/:id",
  authenticate,
  authorize("teacher"),
  validate(updateQuestionSchema),
  updateQuestion
);

router.delete(
  "/questions/:id",
  authenticate,
  authorize("teacher"),
  deleteQuestion
);

export default router;