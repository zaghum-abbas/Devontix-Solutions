import { NextRequest } from "next/server";
import {
  errorResponse,
  successResponse,
  unauthorizedResponse,
  internalErrorResponse,
} from "@/lib/response";
import { userService } from "@/services/userService";
import { generateToken } from "@/lib/tokens/jwt";
import { Messages } from "@/conts/enums";
import { loginSchema } from "@/lib/validations";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { error, value } = loginSchema.validate(body, { abortEarly: false });
    if (error) {
      const firstError = error.details[0].message;
      return errorResponse(firstError, 400);
    }

    const { email, password } = value;
    const user = await userService.login({ email, password });

    const token = generateToken({
      userId: user.id,
      role: user.role,
    });

    const responseData = {
      token,
      user,
    };

    return successResponse(Messages.USER_LOGIN_SUCCESS, responseData);
  } catch (error) {
    console.error("Login error:", error);

    if (error instanceof Error) {
      if (error.message === Messages.INVALID_EMAIL_OR_PASSWORD) {
        return unauthorizedResponse(error.message);
      }
      return internalErrorResponse(Messages.INTERNAL_SERVER_ERROR);
    }

    return internalErrorResponse(Messages.INTERNAL_SERVER_ERROR);
  }
}
