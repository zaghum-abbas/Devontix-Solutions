import { NextRequest } from "next/server";
import {
  successResponse,
  errorResponse,
  internalErrorResponse,
} from "@/lib/response";
import { dashboardService } from "@/services/dashboardService";
import { authenticateUser, requireRole } from "@/lib/middleware/auth";

export async function GET(request: NextRequest) {
  try {
    const { role } = await authenticateUser(request);
    requireRole("Admin")(role);

    const stats = await dashboardService.getStats();
    return successResponse("Dashboard stats fetched successfully", stats);
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === "Admin access required")
        return errorResponse(error.message, 403);
      if (error.message === "No token provided")
        return errorResponse(error.message, 401);
    }
    return internalErrorResponse();
  }
}
