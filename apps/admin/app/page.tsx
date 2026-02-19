// app/dashboard/page.tsx
"use client";

import Layout from "@/layouts/Layout";
import ProtectedRoute from "@/components/ProtectedRoute";
import { DashboardProvider, useDashboard } from "../app/contexts/DashboardContext";
import StatCard from "@/components/dashboard/StatCard";
import RecentOrders from "@/components/dashboard/RecentOrders";
import RecentUsers from "@/components/dashboard/RecentUsers";
import RevenueChart from "@/components/dashboard/RevenueChart";
import TopProducts from "@/components/dashboard/TopProducts";
import TrendsChart from "@/components/dashboard/TrendsChart";

function DashboardContent() {
  const { data, loading, error, refreshData } = useDashboard();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading dashboard data...</p>
          </div>
        </div>
      </Layout>
    );
  }

  if (error || !data) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="text-red-600 text-6xl mb-4">⚠️</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Oops! Something went wrong</h2>
            <p className="text-gray-600 mb-4">{error || "Failed to load dashboard data"}</p>
            <button
              onClick={refreshData}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Try Again
            </button>
          </div>
        </div>
      </Layout>
    );
  }

  const { summary, recent, charts, trends } = data;

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
            <p className="text-gray-600 mt-1">Welcome back! Here's what's happening with your store.</p>
          </div>
          <button
            onClick={refreshData}
            className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition"
            title="Refresh Data"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Revenue"
            value={formatCurrency(summary.orders.revenue)}
            icon="💰"
            color="bg-green-500"
            trend={{ value: 12, isPositive: true }}
            subtitle={`${summary.orders.total} orders`}
          />
          <StatCard
            title="Total Orders"
            value={summary.orders.total}
            icon="📦"
            color="bg-blue-500"
            subtitle={`${summary.orders.pending} pending, ${summary.orders.delivered} delivered`}
          />
          <StatCard
            title="Total Products"
            value={summary.products.total}
            icon="🏷️"
            color="bg-purple-500"
            subtitle={`${summary.products.totalStock} in stock`}
          />
          <StatCard
            title="Total Users"
            value={summary.users.total}
            icon="👥"
            color="bg-yellow-500"
            subtitle={`${summary.users.active} active`}
          />
        </div>

        {/* Second Row - Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <TrendsChart data={trends} />
          </div>
          <div>
            <RevenueChart data={charts.revenueByBrand} />
          </div>
        </div>

        {/* Third Row - Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <RecentOrders orders={recent.orders} />
          <RecentUsers users={recent.users} />
        </div>

        {/* Fourth Row - Top Products */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <TopProducts products={charts.topProducts} />
          
          {/* Order Status Summary */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Order Status</h2>
            <div className="space-y-4">
              {charts.orderStatus.map((status) => (
                <div key={status._id}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="capitalize text-gray-600">{status._id}</span>
                    <span className="font-medium text-gray-800">{status.count} orders</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${
                        status._id === 'delivered' ? 'bg-green-500' :
                        status._id === 'processing' ? 'bg-blue-500' :
                        status._id === 'shipped' ? 'bg-purple-500' :
                        status._id === 'pending' ? 'bg-yellow-500' :
                        'bg-gray-500'
                      }`}
                      style={{ width: `${(status.count / summary.orders.total) * 100}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Revenue: {formatCurrency(status.revenue)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardProvider>
        <DashboardContent />
      </DashboardProvider>
    </ProtectedRoute>
  );
}