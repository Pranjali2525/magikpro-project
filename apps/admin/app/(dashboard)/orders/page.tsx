"use client";

import { useState, useEffect, useRef } from "react";
import Layout from "@/layouts/Layout";
import ProtectedRoute from "@/components/ProtectedRoute";
import { OrderProvider, useOrders } from "../../contexts/OrderContext";
import OrderTabs from "@/components/orders/OrderTabs";
import OrdersTable from "@/components/orders/OrdersTable";
import { Order } from "../../../types/order.types";
import Pagination from "@/components/ui/Pagination";
import CreateOrderModal from "@/components/orders/CreateOrderModal";
import { motion } from "framer-motion";
import { Plus, Wallet, ShoppingBag, TrendingUp, AlertCircle } from "lucide-react";

function OrdersContent() {
  const {
    orders,
    brands,
    stats,
    selectedBrand,
    setSelectedBrand,
    loading,
    error,
    goToPage,       
    setPageSize, 
    fetchOrders,
    updateOrderStatus,
    deleteOrder,
    pagination,
  } = useOrders();

  const [createModalOpen, setCreateModalOpen] = useState(false);

  const [allOrders, setAllOrders] = useState<Order[]>([]);
  const hasLoadedAll = useRef(false);

  useEffect(() => {
    if (!selectedBrand && orders.length > 0) {
      setAllOrders(orders);
      hasLoadedAll.current = true;
    }
  }, [orders, selectedBrand]);

  //  const totalCounts = {
  //   all: stats?.overview?.totalOrders || 0,
  //   magikpro: allOrders.filter(o =>
  //     o.brandId?.name === "MagikPro" || o.brandId?.slug === "magikpro"
  //   ).length,
  //   nutrinative: allOrders.filter(o =>
  //     o.brandId?.name === "Nutrinative" || o.brandId?.slug === "nutrinative"
  //   ).length
  // };

  const totalCounts = {
    all: hasLoadedAll.current
      ? allOrders.length
      : stats?.overview?.totalOrders || 0,
    magikpro: allOrders.filter(
      (o) => o.brandId?.name === "MagikPro" || o.brandId?.slug === "magikpro",
    ).length,
    nutrinative: allOrders.filter(
      (o) =>
        o.brandId?.name === "Nutrinative" || o.brandId?.slug === "nutrinative",
    ).length,
  };

  const handleCreateSuccess = () => {
    // Refresh orders list
    if (selectedBrand) {
      fetchOrders(selectedBrand._id, pagination.page);
    } else {
      fetchOrders(undefined, pagination.page);
    }
  };

  return (
    <Layout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Orders</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Manage orders from MagikPro and Nutrinative
            </p>
          </div>

          {/* Stats Summary */}
          {stats && (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
                <div className="p-2.5 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 rounded-xl">
                  <Wallet className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Total Revenue</p>
                  <p className="text-lg font-bold text-slate-800 dark:text-white">₹{stats.overview.totalRevenue.toLocaleString()}</p>
                </div>
              </div>
              <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
                <div className="p-2.5 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-xl">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Total Orders</p>
                  <p className="text-lg font-bold text-slate-800 dark:text-white">{stats.overview.totalOrders}</p>
                </div>
              </div>
              <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4 col-span-2 md:col-span-1">
                <div className="p-2.5 bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 rounded-xl">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Avg. Order Value</p>
                  <p className="text-lg font-bold text-slate-800 dark:text-white">₹{stats.overview.averageOrderValue.toLocaleString()}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Error Message */}
        {error && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl flex items-center gap-3 text-red-600 dark:text-red-400"
          >
            <AlertCircle className="w-5 h-5" />
            <p className="text-sm font-medium">{error}</p>
          </motion.div>
        )}

        <div className="space-y-2">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            {/* Brand Tabs */}
            <div className="flex-1 w-full sm:w-auto overflow-hidden">
              <OrderTabs
                brands={brands}
                selectedBrand={selectedBrand}
                onSelectBrand={setSelectedBrand}
                counts={totalCounts}
                loading={loading}
              />
            </div>

            <button
              onClick={() => setCreateModalOpen(true)}
              className="flex items-center justify-center space-x-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-200/50 hover:shadow-blue-300/50 font-medium whitespace-nowrap w-full sm:w-auto"
            >
              <Plus className="w-5 h-5" />
              <span>Create Order</span>
            </button>
          </div>

          {/* Orders Table */}
          {loading && orders.length === 0 ? (
            <div className="flex justify-center py-24">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          ) : (
            <OrdersTable
              orders={orders}
              onStatusUpdate={updateOrderStatus}
              onDelete={deleteOrder}
            />
          )}
        </div>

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
      </div>

      <CreateOrderModal
        isOpen={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        brands={brands}
        selectedBrand={selectedBrand}
        onSuccess={handleCreateSuccess}
      />
      
    </Layout>
  );
}

export default function OrdersPage() {
  return (
    <ProtectedRoute>
      <OrderProvider>
        <OrdersContent />
      </OrderProvider>
    </ProtectedRoute>
  );
}
