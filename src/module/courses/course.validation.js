import Joi from "joi";

export const createCourseSchema = Joi.object({
  title: Joi.string().min(3).max(100).required(),
  description: Joi.string().allow(""),
  price: Joi.number().min(0),
  category: Joi.string().optional(),
});

export const updateCourseSchema = Joi.object({
  title: Joi.string().min(3).max(100).optional(),
  description: Joi.string().optional(),
  price: Joi.number().min(0).optional(),
  category: Joi.string().optional(),
});

export const courseIdSchema = Joi.object({
  id: Joi.string().hex().length(24).required(),
});