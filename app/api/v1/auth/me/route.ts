import { NextRequest } from "next/server";
import {
  successResponse,
  errorResponse,
  internalErrorResponse,
} from "@/lib/response";
import { userService } from "@/services/userService";
import { getTokenFromRequest, verifyToken } from "@/lib/tokens/jwt";
import { StatusCodes, Messages } from "@/conts/enums";

export async function GET(request: NextRequest) {
  try {
    const token = getTokenFromRequest(request);
    if (!token) {
      return errorResponse(
        Messages.NO_TOKEN_PROVIDED,
        StatusCodes.UNAUTHORIZED
      );
    }

    const { userId } = verifyToken(token);
    const user = await userService.getUserById(userId);

    if (!user) {
      return errorResponse(Messages.USER_NOT_FOUND, StatusCodes.NOT_FOUND);
    }

    return successResponse(Messages.USER_FETCHED_SUCCESS, user);
  } catch {
    return internalErrorResponse(Messages.INTERNAL_SERVER_ERROR);
  }
}
