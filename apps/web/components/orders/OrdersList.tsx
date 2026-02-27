'use client';

import { Package } from 'lucide-react';
import { Order } from '../../types/orders';
import OrderCard from './OrderCard';
import OrdersSkeleton from './OrdersSkeleton';
import Link from 'next/link';

interface OrdersListProps {
  orders: Order[];
  isLoading: boolean;
  theme: any;
}

export default function OrdersList({ orders, isLoading, theme }: OrdersListProps) {
  if (isLoading) {
    return <OrdersSkeleton />;
  }

  if (orders.length === 0) {
    return (
      <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
        <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
          <Package size={32} className="text-gray-400" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">No orders found</h3>
        <p className="text-gray-500 mb-6">
          You haven't placed any orders yet.
        </p>
        <Link
          href="/products"
          className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {orders.map((order, index) => (
        <OrderCard key={order.id} order={order} index={index} theme={theme} />
      ))}
    </div>
  );
}