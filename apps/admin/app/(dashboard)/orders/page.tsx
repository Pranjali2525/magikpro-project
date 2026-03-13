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
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-semibold text-gray-800">Orders</h1>
            <p className="text-sm text-gray-600 mt-1">
              Manage orders from MagikPro and Nutrinative
            </p>
          </div>

          {/* Stats Summary */}
          {stats && (
            <div className="flex space-x-6">
              <div className="text-right">
                <p className="text-sm text-gray-600">Total Revenue</p>
                <p className="text-xl font-semibold text-green-600">
                  ₹{stats.overview.totalRevenue.toLocaleString()}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">Total Orders</p>
                <p className="text-xl font-semibold text-blue-600">
                  {stats.overview.totalOrders}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">Avg. Order Value</p>
                <p className="text-xl font-semibold text-purple-600">
                  ₹{stats.overview.averageOrderValue.toLocaleString()}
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

        <div className="space-y-2">
          <div className="flex justify-between items-center">
            {/* Brand Tabs */}
            <OrderTabs
              brands={brands}
              selectedBrand={selectedBrand}
              onSelectBrand={setSelectedBrand}
              counts={totalCounts}
              loading={loading}
            />

            <button
              onClick={() => setCreateModalOpen(true)}
              className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span>Create Order</span>
            </button>
          </div>

          {/* Orders Table */}
          {loading && orders.length === 0 ? (
            <div className="flex justify-center py-12">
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
