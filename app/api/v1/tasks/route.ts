import { NextRequest } from "next/server";
import {
  successResponse,
  createdResponse,
  errorResponse,
  internalErrorResponse,
} from "@/lib/response";
import { taskService } from "@/services/taskService";
import { authenticateUser, requireRole } from "@/lib/middleware/auth";
import { createTaskSchema } from "@/lib/validations";
import { Messages, StatusCodes } from "@/conts/enums";

export async function POST(request: NextRequest) {
  try {
    const { userId, role } = await authenticateUser(request);
    requireRole("Admin")(role);

    const body = await request.json();
    const { error, value } = createTaskSchema.validate(body, {
      abortEarly: false,
    });
    if (error)
      return errorResponse(error.details[0].message, StatusCodes.BAD_REQUEST);

    const task = await taskService.create({ ...value, createdBy: userId });
    return createdResponse(Messages.TASK_CREATED_SUCCESS, task);
  } catch (error: any) {
    const msg = error.message || Messages.INTERNAL_SERVER_ERROR;

    if (msg === Messages.ADMIN_ACCESS_REQUIRED)
      return errorResponse(msg, StatusCodes.FORBIDDEN);

    if (msg === Messages.NO_TOKEN_PROVIDED)
      return errorResponse(Messages.UNAUTHORIZED, StatusCodes.UNAUTHORIZED);

    return internalErrorResponse(Messages.INTERNAL_SERVER_ERROR);
  }
}

export async function GET(request: NextRequest) {
  try {
    const { userId, role } = await authenticateUser(request);
    const tasks = await taskService.getAll(role, userId);
    return successResponse(Messages.TASKS_FETCHED_SUCCESS, tasks);
  } catch (error: any) {
    const msg = error.message || Messages.INTERNAL_SERVER_ERROR;

    if (msg === Messages.NO_TOKEN_PROVIDED)
      return errorResponse(
        Messages.NO_TOKEN_PROVIDED,
        StatusCodes.UNAUTHORIZED
      );

    return internalErrorResponse(Messages.INTERNAL_SERVER_ERROR);
  }
}
