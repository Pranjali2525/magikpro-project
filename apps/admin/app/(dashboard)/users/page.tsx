"use client";

import { useState } from "react";
import Layout from "@/layouts/Layout";
import ProtectedRoute from "@/components/ProtectedRoute";
import { UserProvider, useUsers } from "../../contexts/UserContext";
import UserTabs from "@/components/users/UserTabs";
import UsersTable from "@/components/users/UsersTable";
import Pagination from "@/components/ui/Pagination";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { Users, UserCheck, UserX, AlertCircle } from "lucide-react";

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
    magikpro: allUsers?.filter(u => u.brand === "magikpro").length || 0,
    nutrinative: allUsers?.filter(u => u.brand === "nutrinative").length || 0
  };

  // Animation variants for staggered entrance
  const containerVariants: Variants= {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { 
        when: "beforeChildren",
        staggerChildren: 0.1,
        duration: 0.3
      } 
    }
  };

  const itemVariants: Variants= {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <Layout>
      <motion.div 
        className="space-y-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header Section */}
        <motion.div variants={itemVariants} className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">User Management</h1>
            <p className="text-slate-500 text-lg">
              Overview of all registered customers across brands.
            </p>
          </div>

          {/* Stats Cards */}
          {stats && (
            <div className="grid grid-cols-3 gap-4 w-full lg:w-auto">
               {/* Total */}
               <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center justify-center min-w-27.5 hover:shadow-md transition-shadow group cursor-default">
                  <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl mb-2 group-hover:scale-110 transition-transform">
                    <Users size={20} strokeWidth={2.5} />
                  </div>
                  <span className="text-2xl font-bold text-slate-800">{stats.total || 0}</span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total</span>
               </div>

               {/* Active */}
               <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center justify-center min-w-27.5 hover:shadow-md transition-shadow group cursor-default">
                  <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl mb-2 group-hover:scale-110 transition-transform">
                    <UserCheck size={20} strokeWidth={2.5} />
                  </div>
                  <span className="text-2xl font-bold text-slate-800">{stats.active || 0}</span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Active</span>
               </div>

               {/* Inactive */}
               <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center justify-center min-w-27.5 hover:shadow-md transition-shadow group cursor-default">
                  <div className="p-2.5 bg-slate-100 text-slate-500 rounded-xl mb-2 group-hover:scale-110 transition-transform">
                    <UserX size={20} strokeWidth={2.5} />
                  </div>
                  <span className="text-2xl font-bold text-slate-800">{stats.inactive || 0}</span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Inactive</span>
               </div>
            </div>
          )}
        </motion.div>

        {/* Error Message */}
        {error && (
          <motion.div variants={itemVariants} className="p-4 bg-red-50 border border-red-200 rounded-2xl flex items-center gap-3 text-red-700 shadow-sm">
            <AlertCircle size={20} className="shrink-0" />
            <p className="text-sm font-medium">{error}</p>
          </motion.div>
        )}

        <motion.div variants={itemVariants} className="space-y-6">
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
          <div className="flex flex-col items-center justify-center py-24 text-slate-400">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-current mb-4"></div>
            <p className="font-medium">Loading users...</p>
          </div>
        ) : (
          <div className="min-h-100">
            <UsersTable
              users={users}
              onStatusToggle={toggleUserStatus}
              onDelete={deleteUser}
              onUpdate={updateUser}
            />
            
            {/* Pagination */}
            {pagination?.total > 0 && (
              <div className="mt-6">
              <Pagination
                currentPage={pagination.page}
                totalPages={pagination.pages}
                totalItems={pagination.total}
                pageSize={pagination.limit}
                onPageChange={goToPage}
                onPageSizeChange={setPageSize}
                showPageSize={true}
              />
              </div>
            )}
          </div>
        )}
        </motion.div>
      </motion.div>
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