import { NextRequest } from "next/server";
import {
  successResponse,
  errorResponse,
  internalErrorResponse,
} from "@/lib/response";
import { taskService } from "@/services/taskService";
import { authenticateUser, requireRole } from "@/lib/middleware/auth";
import { updateTaskSchema } from "@/lib/validations";
import { Messages, StatusCodes } from "@/conts/enums";

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { userId, role } = await authenticateUser(request);
    const { id } = await params;

    const body = await request.json();
    const { error, value } = updateTaskSchema.validate(body, {
      abortEarly: false,
    });
    if (error) return errorResponse(error.details[0].message, 400);

    const task = await taskService.update(id, value, role, userId);
    return successResponse(Messages.TASK_UPDATED_SUCCESS, task);
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === Messages.TASK_NOT_FOUND)
        return errorResponse(error.message, StatusCodes.NOT_FOUND);
      if (error.message === Messages.YOU_CAN_ONLY_UPDATE_YOUR_ASSIGNED_TASKS)
        return errorResponse(error.message, 403);
    }
    return internalErrorResponse(Messages.INTERNAL_SERVER_ERROR);
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { role } = await authenticateUser(request);
    requireRole("Admin")(role);

    const { id } = await params;
    await taskService.delete(id);
    return successResponse(Messages.TASK_DELETED_SUCCESS);
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === Messages.ADMIN_ACCESS_REQUIRED)
        return errorResponse(error.message, StatusCodes.FORBIDDEN);
      if (error.message === Messages.TASK_NOT_FOUND)
        return errorResponse(error.message, StatusCodes.NOT_FOUND);
    }
    return internalErrorResponse(Messages.INTERNAL_SERVER_ERROR);
  }
}
