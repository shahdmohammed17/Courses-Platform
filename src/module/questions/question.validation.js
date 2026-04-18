import Joi from "joi";

export const addQuestionSchema = Joi.object({
  text: Joi.string().min(2).required(),
  options: Joi.array().items(Joi.string().required()).min(2).max(5).required(),
  correctAnswerIndex: Joi.number().integer().min(0).required(),
});

export const updateQuestionSchema = Joi.object({
  text: Joi.string().min(2).optional(),
  options: Joi.array().items(Joi.string().required()).min(2).max(5).optional(),
  correctAnswerIndex: Joi.number().integer().min(0).optional(),
});

export const submitQuizSchema = Joi.object({
  answers: Joi.array()
    .items(
      Joi.object({
        questionId: Joi.string().hex().length(24).required(),
        selectedAnswerIndex: Joi.number().integer().min(0).required(),
      })
    )
    .min(1)
    .required(),
});