import Question from "./question.model.js";
import Session from "../sessions/session.model.js";
import Course from "../courses/course.model.js";
import Enrollment from "../enrollments/enrollment.model.js";

export const addQuestionService = async (req) => {
  const { sessionId } = req.params;
  const { text, options, correctAnswerIndex } = req.body;

  const session = await Session.findById(sessionId).populate("course");
  if (!session) {
    throw new Error("Session not found");
  }

  if (session.course.teacher.toString() !== req.user._id.toString()) {
    throw new Error("You are not allowed to add questions to this session");
  }

  if (correctAnswerIndex >= options.length) {
    throw new Error("correctAnswerIndex must be a valid index in options");
  }

  const question = await Question.create({
    session: sessionId,
    text,
    options,
    correctAnswerIndex,
  });

  return {
    message: "Question added successfully",
    question,
  };
};

export const getSessionQuestionsService = async (req) => {
  const { sessionId } = req.params;

  const session = await Session.findById(sessionId);
  if (!session) {
    throw new Error("Session not found");
  }

  if (req.user.role === "teacher") {
    const course = await Course.findById(session.course);
    if (!course) {
      throw new Error("Course not found");
    }

    if (course.teacher.toString() !== req.user._id.toString()) {
      throw new Error("You are not allowed to view these questions");
    }

    const questions = await Question.find({ session: sessionId });
    return {
      results: questions.length,
      questions,
    };
  }

  if (req.user.role === "student") {
    const enrollment = await Enrollment.findOne({
      student: req.user._id,
      course: session.course,
    });

    if (!enrollment) {
      throw new Error("You must be enrolled to view questions");
    }

    const questions = await Question.find({ session: sessionId }).select(
      "-correctAnswerIndex"
    );

    return {
      results: questions.length,
      questions,
    };
  }

  throw new Error("Unauthorized");
};

export const updateQuestionService = async (req) => {
  const { id } = req.params;
  const { text, options, correctAnswerIndex } = req.body;

  const question = await Question.findById(id);
  if (!question) {
    throw new Error("Question not found");
  }

  const session = await Session.findById(question.session).populate("course");
  if (!session) {
    throw new Error("Session not found");
  }

  if (session.course.teacher.toString() !== req.user._id.toString()) {
    throw new Error("You are not allowed to update this question");
  }

  const finalOptions = options || question.options;
  const finalCorrectIndex =
    correctAnswerIndex !== undefined
      ? correctAnswerIndex
      : question.correctAnswerIndex;

  if (finalCorrectIndex >= finalOptions.length) {
    throw new Error("correctAnswerIndex must be a valid index in options");
  }

  if (text) question.text = text;
  if (options) question.options = options;
  if (correctAnswerIndex !== undefined) {
    question.correctAnswerIndex = correctAnswerIndex;
  }

  await question.save();

  return {
    message: "Question updated successfully",
    question,
  };
};

export const deleteQuestionService = async (req) => {
  const { id } = req.params;

  const question = await Question.findById(id);
  if (!question) {
    throw new Error("Question not found");
  }

  const session = await Session.findById(question.session).populate("course");
  if (!session) {
    throw new Error("Session not found");
  }

  if (session.course.teacher.toString() !== req.user._id.toString()) {
    throw new Error("You are not allowed to delete this question");
  }

  await question.deleteOne();

  return {
    message: "Question deleted successfully",
  };
};

export const submitQuizService = async (req) => {
  const { sessionId } = req.params;
  const { answers } = req.body;

  const session = await Session.findById(sessionId);
  if (!session) {
    throw new Error("Session not found");
  }

  const enrollment = await Enrollment.findOne({
    student: req.user._id,
    course: session.course,
  });

  if (!enrollment) {
    throw new Error("You must be enrolled to submit quiz answers");
  }

  const questions = await Question.find({ session: sessionId });

  if (!questions.length) {
    throw new Error("No questions found for this session");
  }

  let correctCount = 0;

  for (const question of questions) {
    const submittedAnswer = answers.find(
      (answer) => answer.questionId === question._id.toString()
    );

    if (
      submittedAnswer &&
      submittedAnswer.selectedAnswerIndex === question.correctAnswerIndex
    ) {
      correctCount++;
    }
  }

  const score = correctCount / questions.length;
  const passed = score >= 0.7;

  if (passed) {
    const alreadyCompleted = enrollment.completedSessions.some(
      (id) => id.toString() === sessionId
    );

    if (!alreadyCompleted) {
      enrollment.completedSessions.push(sessionId);
      await enrollment.save();
    }
  }

  return {
    message: passed ? "Quiz passed" : "Quiz failed",
    passed,
    correctAnswers: correctCount,
    totalQuestions: questions.length,
    percentage: Math.round(score * 100),
  };
};