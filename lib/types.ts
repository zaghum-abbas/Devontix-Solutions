export type UserRole = "Admin" | "Developer";
export type ProjectStatus = "planned" | "active" | "completed" | "archived";
export type TaskStatus = "todo" | "in_progress" | "blocked" | "done";
export type TaskPriority = "low" | "medium" | "high";

export interface User {
  id: string;
  email: string;
  password: string;
  role: UserRole;
  name?: string;
}

export interface AuthTokenPayload {
  userId: string;
  role: UserRole;
}

export interface RegisterRequest {
  email: string;
  password: string;
  role: UserRole;
  name?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: {
    id: string;
    email: string;
    role: UserRole;
    name?: string;
  };
}

export interface UserResponse {
  id: string;
  email: string;
  role: UserRole;
  name?: string;
}
