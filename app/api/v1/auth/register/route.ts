import { NextRequest } from "next/server";
import {
  errorResponse,
  createdResponse,
  internalErrorResponse,
} from "@/lib/response";
import { userService } from "@/services/userService";
import { Messages, StatusCodes } from "@/conts/enums";
import { registerSchema } from "@/lib/validations";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    console.log("body", body);

    const { error, value } = registerSchema.validate(body, {
      abortEarly: false,
    });
    if (error) {
      const firstError = error.details[0].message;
      return errorResponse(firstError, StatusCodes.BAD_REQUEST);
    }

    const { email, password, role, name } = value;

    const userData = await userService.register({
      email,
      password,
      role,
      name,
    });

    return createdResponse(Messages.USER_REGISTERED_SUCCESS, userData);
  } catch (error) {
    console.error("Registration error:", error);

    if (error instanceof Error) {
      if (error.message === Messages.USER_EMAIL_EXISTS) {
        return errorResponse(error.message, 400);
      }
      return internalErrorResponse(Messages.INTERNAL_SERVER_ERROR);
    }

    return internalErrorResponse(Messages.INTERNAL_SERVER_ERROR);
  }
}
