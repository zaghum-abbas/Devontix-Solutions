import { NextRequest } from "next/server";
import {
  successResponse,
  errorResponse,
  internalErrorResponse,
} from "@/lib/response";
import { userService } from "@/services/userService";
import { authenticateUser, requireRole } from "@/lib/middleware/auth";
import { Messages, StatusCodes } from "@/conts/enums";

export async function GET(request: NextRequest) {
  try {
    const { role } = await authenticateUser(request);
    requireRole("Admin")(role);

    const users = await userService.getAll({ role: { $ne: "Admin" } });

    return successResponse(Messages.USERS_FETCHED_SUCCESS, users);
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === Messages.ADMIN_ACCESS_REQUIRED)
        return errorResponse(error.message, StatusCodes.FORBIDDEN);

      if (error.message === Messages.NO_TOKEN_PROVIDED)
        return errorResponse(error.message, StatusCodes.UNAUTHORIZED);
    }

    return internalErrorResponse(Messages.INTERNAL_SERVER_ERROR);
  }
}
