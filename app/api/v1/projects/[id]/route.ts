import { NextRequest } from "next/server";
import {
  successResponse,
  errorResponse,
  internalErrorResponse,
} from "@/lib/response";
import { projectService } from "@/services/projectService";
import { authenticateUser, requireRole } from "@/lib/middleware/auth";
import { updateProjectSchema } from "@/lib/validations";
import { Messages } from "@/conts/enums";

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { userId, role } = await authenticateUser(request);
    requireRole("Admin")(role);

    const body = await request.json();
    const { error, value } = updateProjectSchema.validate(body, {
      abortEarly: false,
    });
    if (error) return errorResponse(error.details[0].message, 400);

    const { id } = await params;
    const project = await projectService.update(id, value, userId);
    return successResponse(Messages.PROJECT_UPDATED_SUCCESS, project);
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === Messages.ADMIN_ACCESS_REQUIRED)
        return errorResponse(error.message, 403);
      if (error.message === Messages.PROJECT_NOT_FOUND)
        return errorResponse(error.message, 404);
      if (error.message === Messages.ONLY_OWNER_CAN_UPDATE_PROJECT)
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
    const { userId, role } = await authenticateUser(request);
    requireRole("Admin")(role);

    const { id } = await params;
    await projectService.delete(id, userId);
    return successResponse(Messages.PROJECT_DELETED_SUCCESS);
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === Messages.ADMIN_ACCESS_REQUIRED)
        return errorResponse(error.message, 403);
      if (error.message === Messages.PROJECT_NOT_FOUND)
        return errorResponse(error.message, 404);
      if (error.message === Messages.ONLY_OWNER_CAN_DELETE_PROJECT)
        return errorResponse(error.message, 403);
    }
    return internalErrorResponse(Messages.INTERNAL_SERVER_ERROR);
  }
}
