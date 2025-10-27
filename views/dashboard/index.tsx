"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { Button } from "@/components/ui/button";

interface DashboardStats {
  totalUsers: number;
  totalAdmins: number;
  totalDevelopers: number;
  totalProjects: number;
  activeProjects: number;
  completedProjects: number;
  totalTasks: number;
  todoTasks: number;
  inProgressTasks: number;
  doneTasks: number;
}

export default function DashboardView() {
  const router = useRouter();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        router.push("/login");
        return;
      }

      try {
        const { data } = await axios.get("/api/v1/dashboard/stats", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (data.success) {
          setStats(data.data);
        } else {
          setError(data.message);
        }
      } catch (err: any) {
        if (err.response?.status === 401 || err.response?.status === 403) {
          localStorage.removeItem("token");
          router.push("/login");
        } else {
          setError("Failed to load dashboard stats");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-red-600">{error}</div>
      </div>
    );
  }

  const StatCard = ({
    title,
    value,
    subtitle,
    color,
  }: {
    title: string;
    value: number;
    subtitle?: string;
    color: string;
  }) => (
    <div className={`bg-white rounded-lg shadow-md p-6 ${color} border-l-4`}>
      <h3 className="text-sm font-medium text-gray-600 mb-1">{title}</h3>
      <p className="text-3xl font-bold text-gray-900">{value}</p>
      {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <Button
            onClick={() => {
              localStorage.removeItem("token");
              router.push("/login");
            }}
            className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 cursor-pointer"
          >
            Logout
          </Button>
        </div>

        {stats && (
          <>
            {/* Users Stats */}
            <div className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                Users Overview
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard
                  title="Total Users"
                  value={stats.totalUsers}
                  color="border-blue-500"
                />
                <StatCard
                  title="Admins"
                  value={stats.totalAdmins}
                  subtitle={`${Math.round(
                    (stats.totalAdmins / stats.totalUsers) * 100
                  )}% of total`}
                  color="border-purple-500"
                />
                <StatCard
                  title="Developers"
                  value={stats.totalDevelopers}
                  subtitle={`${Math.round(
                    (stats.totalDevelopers / stats.totalUsers) * 100
                  )}% of total`}
                  color="border-green-500"
                />
              </div>
            </div>

            {/* Projects Stats */}
            <div className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                Projects Overview
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard
                  title="Total Projects"
                  value={stats.totalProjects}
                  color="border-indigo-500"
                />
                <StatCard
                  title="Active Projects"
                  value={stats.activeProjects}
                  subtitle={`${Math.round(
                    (stats.activeProjects / stats.totalProjects) * 100
                  )}% active`}
                  color="border-yellow-500"
                />
                <StatCard
                  title="Completed Projects"
                  value={stats.completedProjects}
                  subtitle={`${Math.round(
                    (stats.completedProjects / stats.totalProjects) * 100
                  )}% completed`}
                  color="border-green-500"
                />
              </div>
            </div>

            {/* Tasks Stats */}
            <div className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                Tasks Overview
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <StatCard
                  title="Total Tasks"
                  value={stats.totalTasks}
                  color="border-gray-500"
                />
                <StatCard
                  title="To Do"
                  value={stats.todoTasks}
                  subtitle={`${Math.round(
                    (stats.todoTasks / stats.totalTasks) * 100
                  )}%`}
                  color="border-gray-400"
                />
                <StatCard
                  title="In Progress"
                  value={stats.inProgressTasks}
                  subtitle={`${Math.round(
                    (stats.inProgressTasks / stats.totalTasks) * 100
                  )}%`}
                  color="border-blue-400"
                />
                <StatCard
                  title="Done"
                  value={stats.doneTasks}
                  subtitle={`${Math.round(
                    (stats.doneTasks / stats.totalTasks) * 100
                  )}%`}
                  color="border-green-400"
                />
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold mb-3">Quick Actions</h3>
                <div className="space-y-2">
                  <Button className="w-full px-4 py-2 bg-blue-50 hover:bg-blue-100 rounded text-blue-700">
                    Create New Project
                  </Button>
                  <Button className="w-full text-left px-4 py-2 bg-green-50 hover:bg-green-100 rounded text-green-700">
                    Assign Tasks
                  </Button>
                  <Button className="w-full text-left px-4 py-2 bg-purple-50 hover:bg-purple-100 rounded text-purple-700">
                    Manage Users
                  </Button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
