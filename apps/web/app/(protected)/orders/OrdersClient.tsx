'use client';

import { useState } from 'react';
import { Order, OrderStatus } from '../../../types/orders';
import { useOrders } from '../../../lib/hooks/useOrders';
import OrderStats from '../../../components/orders/OrderStats';
import OrdersList from '../../../components/orders/OrdersList';
import { Search, ChevronLeft, ChevronRight } from 'lucide-react';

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
  brand,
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

  const displayOrders = orders.length > 0 ? orders : initialOrders;
  const displayStats = stats.total > 0 ? stats : initialStats;
  const displayPagination = pagination.total > 0 ? pagination : initialPagination;

  const filteredOrders = displayOrders.filter((order) =>
    order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const isMagikPro = theme.name === 'magikpro';
  const accentColor = isMagikPro ? '#2563EB' : '#059669';
  const focusRing = isMagikPro ? 'focus:ring-blue-200 focus:border-blue-400' : 'focus:ring-emerald-200 focus:border-emerald-400';
  const pageBtn = isMagikPro
    ? 'border-blue-200 text-blue-700 hover:bg-blue-50 disabled:opacity-40'
    : 'border-emerald-200 text-emerald-700 hover:bg-emerald-50 disabled:opacity-40';

  return (
    <div className="min-h-screen bg-[#F7F8FA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* Page header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">My Orders</h1>
          <p className="text-sm text-gray-400 mt-1">Track and manage your purchases</p>
        </div>

        {/* Stats */}
        <OrderStats
          stats={displayStats}
          selectedStatus={selectedStatus}
          onStatusChange={setSelectedStatus}
          theme={theme}
        />

        {/* Search */}
        <div className="mb-6 mt-6">
          <div className="relative max-w-sm">
            <Search
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            />
            <input
              type="text"
              placeholder="Search by order number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 ${focusRing} transition-colors placeholder:text-gray-300`}
            />
          </div>
        </div>

        {/* Orders list */}
        <OrdersList orders={filteredOrders} isLoading={isLoading} theme={theme} />

        {/* Pagination */}
        {displayPagination.pages > 1 && (
          <div className="flex items-center justify-center gap-3 mt-10">
            <button
              onClick={() => handlePageChange(displayPagination.page - 1)}
              disabled={displayPagination.page === 1}
              className={`flex items-center gap-1.5 px-4 py-2 text-sm font-medium border rounded-xl transition-colors disabled:cursor-not-allowed ${pageBtn}`}
            >
              <ChevronLeft size={15} />
              Previous
            </button>

            <span className="text-sm text-gray-400 font-medium px-2">
              Page <span className="text-gray-700 font-semibold">{displayPagination.page}</span> of{' '}
              <span className="text-gray-700 font-semibold">{displayPagination.pages}</span>
            </span>

            <button
              onClick={() => handlePageChange(displayPagination.page + 1)}
              disabled={displayPagination.page === displayPagination.pages}
              className={`flex items-center gap-1.5 px-4 py-2 text-sm font-medium border rounded-xl transition-colors disabled:cursor-not-allowed ${pageBtn}`}
            >
              Next
              <ChevronRight size={15} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}