import Joi from "joi";

export const createTaskSchema = Joi.object({
  title: Joi.string()
    .required()
    .messages({ "any.required": "Title is required" }),
  description: Joi.string().optional(),
  project: Joi.string()
    .required()
    .messages({ "any.required": "Project is required" }),
  assignee: Joi.string().optional(),
  priority: Joi.string().valid("low", "medium", "high").optional(),
  dueDate: Joi.date().optional(),
});

export const updateTaskSchema = Joi.object({
  title: Joi.string().optional(),
  description: Joi.string().optional(),
  priority: Joi.string().valid("low", "medium", "high").optional(),
  status: Joi.string()
    .valid("todo", "in_progress", "blocked", "done")
    .optional(),
  dueDate: Joi.date().optional(),
});
