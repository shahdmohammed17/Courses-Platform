import Joi from "joi";

export const mongoIdSchema = Joi.object({
  id: Joi.string().hex().length(24).required(),
});