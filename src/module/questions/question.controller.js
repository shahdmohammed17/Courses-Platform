import {
  addQuestionService,
  deleteQuestionService,
  getSessionQuestionsService,
  submitQuizService,
  updateQuestionService,
} from "./question.service.js";

export const addQuestion = async (req, res, next) => {
  try {
    const result = await addQuestionService(req);
    return res.status(201).json(result);
  } catch (error) {
    next(error);
  }
};

export const getSessionQuestions = async (req, res, next) => {
  try {
    const result = await getSessionQuestionsService(req);
    return res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export const updateQuestion = async (req, res, next) => {
  try {
    const result = await updateQuestionService(req);
    return res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export const deleteQuestion = async (req, res, next) => {
  try {
    const result = await deleteQuestionService(req);
    return res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export const submitQuiz = async (req, res, next) => {
  try {
    const result = await submitQuizService(req);
    return res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};