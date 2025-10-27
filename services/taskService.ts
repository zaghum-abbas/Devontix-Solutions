import { TaskStatus } from "../lib/types";
import connectDB from "../db/connect";
import "../models/User"; // Import to register the model
import "../models/Project"; // Import to register the model
import Task from "../models/Task";

export class TaskService {
  async create(data: {
    title: string;
    description?: string;
    project: string;
    assignee?: string;
    priority?: string;
    dueDate?: Date;
    createdBy: string;
  }) {
    await connectDB();
    return await Task.create(data);
  }

  async getAll(userRole: string, userId: string) {
    await connectDB();
    const query = userRole === "Admin" ? {} : { assignee: userId };
    return await Task.find(query)
      .populate("project", "title")
      .populate("assignee", "name email")
      .populate("createdBy", "name");
  }

  async getById(id: string) {
    await connectDB();
    const task = await Task.findById(id)
      .populate("project", "title")
      .populate("assignee", "name email")
      .populate("createdBy", "name");
    if (!task) throw new Error("Task not found");
    return task;
  }

  async update(
    id: string,
    updates: Record<string, any>,
    userRole: string,
    userId: string
  ) {
    await connectDB();
    const task = await Task.findById(id);
    if (!task) throw new Error("Task not found");

    if (userRole === "Developer" && task.assignee?.toString() !== userId) {
      throw new Error("You can only update your assigned tasks");
    }

    return await Task.findByIdAndUpdate(
      id,
      { ...updates, updatedBy: userId },
      { new: true }
    );
  }

  async delete(id: string) {
    await connectDB();
    const task = await Task.findById(id);
    if (!task) throw new Error("Task not found");
    await Task.findByIdAndDelete(id);
  }
}

export const taskService = new TaskService();
