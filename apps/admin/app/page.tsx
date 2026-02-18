"use client";

import Layout from "@/layouts/Layout";
import { useAuth } from "../app/contexts/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";


function DashboardContent() {
  const { user } = useAuth();

  return (
     <Layout>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-gray-600">Welcome back, {user?.name}!</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { label: "Total Orders", value: "156", icon: "📦", color: "bg-blue-500" },
          { label: "Total Products", value: "2,345", icon: "🏷️", color: "bg-green-500" },
          { label: "Total Users", value: "5,678", icon: "👥", color: "bg-purple-500" },
          { label: "Total Revenue", value: "$45,678", icon: "💰", color: "bg-yellow-500" },
        ].map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">{stat.label}</p>
                <p className="text-2xl font-semibold mt-1">{stat.value}</p>
              </div>
              <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center text-white text-2xl`}>
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
        <div className="space-y-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b last:border-0">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div>
                  <p className="font-medium">New order #00{i}</p>
                  <p className="text-sm text-gray-600">Order placed by John Doe</p>
                </div>
              </div>
              <span className="text-sm text-gray-500">5 min ago</span>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );
}