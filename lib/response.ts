import { Messages, StatusCodes } from "@/conts/enums";

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
}

// Helper to create response object
const createResponse = <T>(
  success: boolean,
  message: string,
  data?: T
): ApiResponse<T> => ({
  success,
  message,
  ...(data !== undefined && { data }),
});

// Response helpers
export const successResponse = <T>(message: string, data?: T) =>
  Response.json(createResponse(true, message, data), {
    status: StatusCodes.OK,
  });

export const createdResponse = <T>(message: string, data?: T) =>
  Response.json(createResponse(true, message, data), {
    status: StatusCodes.CREATED,
  });

export const errorResponse = (
  message: string,
  status = StatusCodes.BAD_REQUEST
) => Response.json(createResponse(false, message), { status });

export const unauthorizedResponse = (message: string) =>
  Response.json(createResponse(false, message), {
    status: StatusCodes.UNAUTHORIZED,
  });

export const forbiddenResponse = (message: string) =>
  Response.json(createResponse(false, message), {
    status: StatusCodes.FORBIDDEN,
  });

export const notFoundResponse = (message: string) =>
  Response.json(createResponse(false, message), {
    status: StatusCodes.NOT_FOUND,
  });

export const internalErrorResponse = (
  message: Messages.INTERNAL_SERVER_ERROR
) =>
  Response.json(createResponse(false, message), {
    status: StatusCodes.INTERNAL_SERVER_ERROR,
  });
