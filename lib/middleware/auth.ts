import { Messages } from "@/conts/enums";
import { getTokenFromRequest, verifyToken } from "../tokens/jwt";

export async function authenticateUser(request: Request) {
  const token = getTokenFromRequest(request);
  if (!token) throw new Error("No token provided");

  const payload = verifyToken(token);
  return { userId: payload.userId, role: payload.role };
}

export function requireRole(requiredRole: string) {
  return (userRole: string) => {
    if (requiredRole === "Admin" && userRole !== "Admin") {
      throw new Error(Messages.ADMIN_ACCESS_REQUIRED);
    }
  };
}
