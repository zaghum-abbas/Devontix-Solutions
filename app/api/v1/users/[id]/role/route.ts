import { NextRequest } from "next/server";
import {
  successResponse,
  errorResponse,
  internalErrorResponse,
} from "@/lib/response";
import { userService } from "@/services/userService";
import { authenticateUser, requireRole } from "@/lib/middleware/auth";
import { Messages, StatusCodes } from "@/conts/enums";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { role: userRole } = await authenticateUser(request);
    requireRole("Admin")(userRole);

    const body = await request.json();
    const { id } = await params;
    const user = await userService.updateRole(id, body.role);

    return successResponse(Messages.ROLE_UPDATED_SUCCESS, user);
  } catch (error) {
    console.log(error);
    if (error instanceof Error) {
      if (error.message === Messages.ADMIN_ACCESS_REQUIRED)
        return errorResponse(error.message, StatusCodes.FORBIDDEN);
      if (error.message === Messages.USER_NOT_FOUND)
        return errorResponse(error.message, StatusCodes.NOT_FOUND);
    }
    return internalErrorResponse(Messages.INTERNAL_SERVER_ERROR);
  }
}
