import jwt from "jsonwebtoken";
import { AuthTokenPayload, UserRole } from "../types";

const JWT_SECRET_ADMIN = process.env.JWT_SECRET_ADMIN!;
const JWT_SECRET_DEVELOPER = process.env.JWT_SECRET_DEVELOPER!;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN!;

export function generateToken(payload: AuthTokenPayload): string {
  const secret =
    payload.role === "Admin" ? JWT_SECRET_ADMIN : JWT_SECRET_DEVELOPER;
  // @ts-ignore - JWT sign type issue with secret
  return jwt.sign(payload, secret, { expiresIn: JWT_EXPIRES_IN });
}

export function verifyToken(token: string): AuthTokenPayload {
  try {
    const decodedWithoutVerify = jwt.decode(token) as AuthTokenPayload;

    if (!decodedWithoutVerify || !decodedWithoutVerify.role) {
      throw new Error("Invalid token payload");
    }

    const secret =
      decodedWithoutVerify.role === "Admin"
        ? JWT_SECRET_ADMIN
        : JWT_SECRET_DEVELOPER;

    const decoded = jwt.verify(token, secret) as AuthTokenPayload;
    return decoded;
  } catch (error) {
    throw new Error("Invalid or expired token");
  }
}

export function getTokenFromRequest(request: Request): string | null {
  const authHeader = request.headers.get("authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return null;
  }
  return authHeader.substring(7);
}
