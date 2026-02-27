'use client';

import { useState } from 'react';
import { Order, OrderStatus } from '../../../types/orders';
import { useOrders } from '../../../lib/hooks/useOrders';
import OrderStats from '../../../components/orders/OrderStats';
import OrdersList from '../../../components/orders/OrdersList';
import { Search, Filter } from 'lucide-react';

interface OrdersClientProps {
  initialOrders: Order[];
  initialStats: any;
  initialPagination: any;
  theme: any;
  brand: string;
}

export default function OrdersClient({ 
  initialOrders, 
  initialStats, 
  initialPagination, 
  theme,
  brand 
}: OrdersClientProps) {
  const {
    orders,
    stats,
    pagination,
    isLoading,
    selectedStatus,
    setSelectedStatus,
    handlePageChange,
  } = useOrders(1);

  const [searchTerm, setSearchTerm] = useState('');

  // Use initial data if hook data is not loaded yet
  const displayOrders = orders.length > 0 ? orders : initialOrders;
  const displayStats = stats.total > 0 ? stats : initialStats;

  // Filter orders by search
  const filteredOrders = displayOrders.filter(order => 
    order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 pt-5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">My Orders</h1>
          <p className="text-gray-600 mt-1">
            Track and manage your orders
          </p>
        </div>

        {/* Stats Cards */}
        <OrderStats 
          stats={displayStats}
          selectedStatus={selectedStatus}
          onStatusChange={setSelectedStatus}
          theme={theme}
        />

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative max-w-md">
            <input
              type="text"
              placeholder="Search by order number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-500"
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          </div>
        </div>

        {/* Orders List */}
        <OrdersList 
          orders={filteredOrders}
          isLoading={isLoading}
          theme={theme}
        />

        {/* Pagination */}
        {pagination.pages > 1 && (
          <div className="flex justify-center mt-8 space-x-2">
            <button
              onClick={() => handlePageChange(pagination.page - 1)}
              disabled={pagination.page === 1}
              className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
            >
              Previous
            </button>
            <span className="px-4 py-2 text-gray-700">
              Page {pagination.page} of {pagination.pages}
            </span>
            <button
              onClick={() => handlePageChange(pagination.page + 1)}
              disabled={pagination.page === pagination.pages}
              className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}