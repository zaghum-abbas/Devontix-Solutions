import { NextRequest } from "next/server";
import {
  successResponse,
  createdResponse,
  errorResponse,
  internalErrorResponse,
} from "@/lib/response";
import { projectService } from "@/services/projectService";
import { authenticateUser, requireRole } from "@/lib/middleware/auth";
import { createProjectSchema } from "@/lib/validations";
import { Messages, StatusCodes } from "@/conts/enums";

export async function POST(request: NextRequest) {
  try {
    const { userId, role } = await authenticateUser(request);
    console.log(userId, role);
    requireRole("Admin")(role);

    const body = await request.json();
    const { error, value } = createProjectSchema.validate(body, {
      abortEarly: false,
    });

    if (error) {
      return errorResponse(error.details[0].message, StatusCodes.BAD_REQUEST);
    }

    const project = await projectService.create({ ...value, ownerId: userId });
    return createdResponse(Messages.PROJECT_CREATED_SUCCESS, project);
  } catch (error) {
    console.log(error);

    if (error instanceof Error) {
      if (error.message === Messages.ADMIN_ACCESS_REQUIRED)
        return errorResponse(error.message, StatusCodes.FORBIDDEN);
      if (error.message === Messages.NO_TOKEN_PROVIDED)
        return errorResponse(error.message, StatusCodes.UNAUTHORIZED);
    }
    return internalErrorResponse(Messages.INTERNAL_SERVER_ERROR);
  }
}

export async function GET(request: NextRequest) {
  try {
    const { userId, role } = await authenticateUser(request);
    const projects = await projectService.getAll(role, userId);
    return successResponse(Messages.PROJECTS_FETCHED_SUCCESS, projects);
  } catch (error) {
    console.log(error);
    if (
      error instanceof Error &&
      error.message === Messages.NO_TOKEN_PROVIDED
    ) {
      return errorResponse(error.message, 401);
    }
    return internalErrorResponse(Messages.INTERNAL_SERVER_ERROR);
  }
}
