import Joi from "joi";

export const subscribeSchema = Joi.object({
  cardNumber: Joi.string().pattern(/^\d{16}$/).optional(),
});