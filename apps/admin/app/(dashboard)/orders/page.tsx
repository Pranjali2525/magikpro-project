"use client";

import { useState, useEffect, useRef } from "react";
import Layout from "@/layouts/Layout";
import ProtectedRoute from "@/components/ProtectedRoute";
import { OrderProvider, useOrders } from "../../contexts/OrderContext";
import OrderTabs from "@/components/orders/OrderTabs";
import OrdersTable from "@/components/orders/OrdersTable";
import { Order } from "../../../types/order.types";
import Pagination from "@/components/ui/Pagination";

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
    updateOrderStatus,
    deleteOrder,
    pagination,
  } = useOrders();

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

        {/* Brand Tabs */}
        <OrderTabs
          brands={brands}
          selectedBrand={selectedBrand}
          onSelectBrand={setSelectedBrand}
          counts={totalCounts}
          loading={loading}
        />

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
