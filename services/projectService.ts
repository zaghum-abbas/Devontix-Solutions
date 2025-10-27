import { UserRole } from "../lib/types";
import connectDB from "../db/connect";
import "../models/User"; // Import to register the model
import Project from "../models/Project";

export class ProjectService {
  async create(data: {
    title: string;
    description?: string;
    ownerId: string;
    members?: string[];
    startDate?: Date;
    endDate?: Date;
  }) {
    await connectDB();
    const { ownerId, ...rest } = data;
    return await Project.create({ ...rest, owner: ownerId });
  }

  async getAll(userRole: UserRole, userId: string) {
    await connectDB();
    const query =
      userRole === "Admin"
        ? {}
        : { $or: [{ owner: userId }, { members: userId }] };
    return await Project.find(query)
      .populate("owner", "name email")
      .populate("members", "name email");
  }

  async getById(id: string) {
    await connectDB();
    const project = await Project.findById(id)
      .populate("owner", "name email")
      .populate("members", "name email");
    if (!project) throw new Error("Project not found");
    return project;
  }

  async update(id: string, updates: Record<string, any>, userId: string) {
    await connectDB();
    const project = await Project.findById(id);
    if (!project) throw new Error("Project not found");
    if (project.owner.toString() !== userId)
      throw new Error("Only owner can update project");
    return await Project.findByIdAndUpdate(id, updates, { new: true });
  }

  async delete(id: string, userId: string) {
    await connectDB();
    const project = await Project.findById(id);
    if (!project) throw new Error("Project not found");
    if (project.owner.toString() !== userId)
      throw new Error("Only owner can delete project");
    await Project.findByIdAndDelete(id);
  }
}

export const projectService = new ProjectService();
