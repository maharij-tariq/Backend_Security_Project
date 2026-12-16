import Joi from "joi";

export const googleAuthSchema = Joi.object({
  credential: Joi.string().trim().required().messages({
    "string.empty": "Google credential token is required",
    "any.required": "Google credential token is required",
  }),
});
