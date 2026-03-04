"use client";

import { useState } from "react";
import Layout from "@/layouts/Layout";
import ProtectedRoute from "@/components/ProtectedRoute";
import { UserProvider, useUsers } from "../../contexts/UserContext";
import UserTabs from "@/components/users/UserTabs";
import UsersTable from "@/components/users/UsersTable";
import Pagination from "@/components/ui/Pagination";

function UsersContent() {
  const { 
    users, 
    allUsers,
    brands, 
    stats,
    selectedBrand, 
    setSelectedBrand,
    loading,
    error,
    pagination,
    goToPage,
    setPageSize,
    updateUser,
    toggleUserStatus,
    deleteUser
  } = useUsers();

  // Calculate counts for tabs
  const totalCounts = {
    all: stats?.total || 0,
    magikpro: allUsers.filter(u => u.brand === "magikpro").length,
    nutrinative: allUsers.filter(u => u.brand === "nutrinative").length
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-semibold text-gray-800">Users</h1>
            <p className="text-sm text-gray-600 mt-1">
              Manage customers from MagikPro and Nutrinative
            </p>
          </div>

          {/* Stats Summary */}
          {stats && (
            <div className="flex space-x-6">
              <div className="text-right">
                <p className="text-sm text-gray-600">Total Users</p>
                <p className="text-xl font-semibold text-blue-600">
                  {stats.total || 0}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">Active</p>
                <p className="text-xl font-semibold text-green-600">
                  {stats.active || 0}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">Inactive</p>
                <p className="text-xl font-semibold text-gray-600">
                  {stats.inactive || 0}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Error Message */}
        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {/* Brand Tabs */}
        <UserTabs 
          brands={brands}
          selectedBrand={selectedBrand}
          onSelectBrand={setSelectedBrand}
          counts={totalCounts}
          loading={loading}
        />

        {/* Users Table */}
        {loading && users.length === 0 ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <>
            <UsersTable
              users={users}
              onStatusToggle={toggleUserStatus}
              onDelete={deleteUser}
              onUpdate={updateUser}
            />
            
            {/* Pagination */}
            {pagination.total > 0 && (
              <Pagination
                currentPage={pagination.page}
                totalPages={pagination.pages}
                totalItems={pagination.total}
                pageSize={pagination.limit}
                onPageChange={goToPage}
                onPageSizeChange={setPageSize}
                showPageSize={true}
              />
            )}
          </>
        )}
      </div>
    </Layout>
  );
}

export default function UsersPage() {
  return (
    <ProtectedRoute>
      <UserProvider>
        <UsersContent />
      </UserProvider>
    </ProtectedRoute>
  );
}