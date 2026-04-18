import Joi from "joi";

export const registerSchema = Joi.object({
  name: Joi.string().min(2).max(50).required(),

  email: Joi.string().email().required(),

  password: Joi.string()
    .pattern(/^(?=.*[A-Z])(?=.*\d).{8,}$/)
    .required()
    .messages({
      "string.pattern.base":
        "Password must be at least 8 characters and contain at least one uppercase letter and one number",
    }),

  role: Joi.string().valid("teacher", "student").required(),

  cardNumber: Joi.when("role", {
    is: "teacher",
    then: Joi.string().pattern(/^\d{16}$/).required(),
    otherwise: Joi.any().optional(),
  }),
});

export const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});