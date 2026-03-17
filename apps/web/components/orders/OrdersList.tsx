'use client';

import { Order } from '../../types/orders';
import OrderCard from './OrderCard';
import Link from 'next/link';
import { Package } from 'lucide-react';

interface OrdersListProps {
  orders: Order[];
  isLoading: boolean;
  theme: any;
}

export default function OrdersList({ orders, isLoading, theme }: OrdersListProps) {
  const isMagikPro = theme.name === 'magikpro';
  const accentBtn = isMagikPro
    ? 'bg-blue-600 hover:bg-blue-700'
    : 'bg-emerald-600 hover:bg-emerald-700';

  if (isLoading) {
    return <OrdersSkeleton />;
  }

  if (orders.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-gray-100">
        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-5 ${isMagikPro ? 'bg-blue-50' : 'bg-emerald-50'
          }`}>
          <Package size={26} className={isMagikPro ? 'text-blue-400' : 'text-emerald-400'} />
        </div>
        <h3 className="text-base font-bold text-gray-900 mb-1">No orders yet</h3>
        <p className="text-sm text-gray-400 mb-7 text-center max-w-xs">
          Looks like you haven't placed any orders. Start shopping to see them here.
        </p>
        <Link
          href="/products"
          className={`inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white rounded-xl transition-colors ${accentBtn}`}
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {orders.map((order, index) => (
        <OrderCard key={order.id} order={order} index={index} theme={theme} />
      ))}
    </div>
  );
}

export function OrdersSkeleton() {
  return (
    <div className="space-y-3">
      {[...Array(3)].map((_, i) => (
        <div
          key={i}
          className="bg-white rounded-2xl border border-gray-100 overflow-hidden animate-pulse"
        >
          {/* Header strip */}
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-100 bg-gray-50/60">
            <div className="flex items-center gap-3">
              <div className="h-4 w-28 bg-gray-200 rounded-lg" />
              <div className="h-5 w-20 bg-gray-200 rounded-full" />
            </div>
            <div className="h-4 w-4 bg-gray-200 rounded" />
          </div>
          {/* Body */}
          <div className="px-5 py-4 flex items-start justify-between gap-4">
            <div className="flex-1 space-y-3">
              <div className="h-3 w-24 bg-gray-100 rounded" />
              <div className="flex gap-2">
                <div className="h-8 w-32 bg-gray-100 rounded-xl" />
                <div className="h-8 w-28 bg-gray-100 rounded-xl" />
              </div>
            </div>
            <div className="text-right space-y-1.5">
              <div className="h-3 w-10 bg-gray-100 rounded ml-auto" />
              <div className="h-7 w-20 bg-gray-200 rounded ml-auto" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}