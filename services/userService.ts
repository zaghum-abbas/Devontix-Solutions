import { UserRole } from "../lib/types";
import { hashPassword, comparePassword } from "../lib/password/auth";
import connectDB from "../db/connect";
import User from "../models/User";

export class UserService {
  async register(data: {
    email: string;
    password: string;
    role: UserRole;
    name?: string;
  }) {
    await connectDB();
    const existingUser = await User.findOne({ email: data.email });
    if (existingUser) throw new Error("User with this email already exists");

    const passwordHash = await hashPassword(data.password);
    const user = await User.create({
      email: data.email,
      passwordHash,
      role: data.role,
      name: data.name,
    });

    return {
      id: user._id.toString(),
      email: user.email,
      role: user.role,
      name: user.name,
    };
  }

  async login(data: { email: string; password: string }) {
    await connectDB();
    const user = await User.findOne({ email: data.email });
    if (!user) throw new Error("Invalid email or password");

    const isPasswordValid = await comparePassword(
      data.password,
      user.passwordHash
    );
    if (!isPasswordValid) throw new Error("Invalid email or password");

    return {
      id: user._id.toString(),
      email: user.email,
      role: user.role,
      name: user.name,
    };
  }

  async getUserById(id: string) {
    await connectDB();
    const user = await User.findById(id);
    if (!user) throw new Error("User not found");
    return {
      id: user._id.toString(),
      email: user.email,
      role: user.role,
      name: user.name,
    };
  }

  async getAll(filter: any) {
    await connectDB();
    return await User.find(filter, "name email role createdAt");
  }

  async updateRole(userId: string, newRole: UserRole) {
    await connectDB();
    const user = await User.findByIdAndUpdate(
      userId,
      { role: newRole },
      { new: true }
    );
    if (!user) throw new Error("User not found");
    return {
      id: user._id.toString(),
      email: user.email,
      role: user.role,
      name: user.name,
    };
  }
}

export const userService = new UserService();
