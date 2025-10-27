import connectDB from "../db/connect";
import User from "../models/User";
import Project from "../models/Project";
import Task from "../models/Task";
import "../models/User";
import "../models/Project";
import "../models/Task";

export class DashboardService {
  async getStats() {
    await connectDB();

    const [users, projects, tasks] = await Promise.all([
      User.countDocuments(),
      Project.countDocuments(),
      Task.countDocuments(),
    ]);

    const [admins, developers] = await Promise.all([
      User.countDocuments({ role: "Admin" }),
      User.countDocuments({ role: "Developer" }),
    ]);

    const [activeProjects, completedProjects] = await Promise.all([
      Project.countDocuments({ status: "active" }),
      Project.countDocuments({ status: "completed" }),
    ]);

    const [todoTasks, inProgressTasks, doneTasks] = await Promise.all([
      Task.countDocuments({ status: "todo" }),
      Task.countDocuments({ status: "in_progress" }),
      Task.countDocuments({ status: "done" }),
    ]);

    return {
      totalUsers: users,
      totalAdmins: admins,
      totalDevelopers: developers,
      totalProjects: projects,
      activeProjects,
      completedProjects,
      totalTasks: tasks,
      todoTasks,
      inProgressTasks,
      doneTasks,
    };
  }
}

export const dashboardService = new DashboardService();
