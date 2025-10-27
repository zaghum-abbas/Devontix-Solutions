import Joi from "joi";

export const createProjectSchema = Joi.object({
  title: Joi.string()
    .required()
    .messages({ "any.required": "Title is required" }),
  description: Joi.string().optional(),
  members: Joi.array().items(Joi.string()).optional(),
  startDate: Joi.date().optional(),
  endDate: Joi.date().optional(),
});

export const updateProjectSchema = Joi.object({
  title: Joi.string().optional(),
  description: Joi.string().optional(),
  members: Joi.array().items(Joi.string()).optional(),
  status: Joi.string()
    .valid("planned", "active", "completed", "archived")
    .optional(),
  startDate: Joi.date().optional(),
  endDate: Joi.date().optional(),
});
