import Joi from "joi";

export const createSessionSchema = Joi.object({
  title: Joi.string().min(3).max(100).required(),
  order: Joi.number().integer().min(1).required(),
  contentType: Joi.string().valid("video", "pdf").required(),
 duration: Joi.number().min(0).optional(),

});

export const updateSessionSchema = Joi.object({
  title: Joi.string().min(3).max(100).optional(),
  order: Joi.number().integer().min(1).optional(),
  contentType: Joi.string().valid("video", "pdf").optional(),
  duration: Joi.number().min(0).optional(),
});