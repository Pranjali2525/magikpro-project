'use client';

import { OrderItem } from '../../types/orders';
import Link from 'next/link';
import { Package } from 'lucide-react';

interface OrderItemsProps {
  items: OrderItem[];
}

export default function OrderItems({ items }: OrderItemsProps) {
  return (
    <div className="divide-y divide-gray-100">
      {items.map((item, index) => (
        <div
          key={index}
          className="flex items-center gap-4 py-4 first:pt-0 last:pb-0"
        >
          {/* Image */}
          <Link href={`/products/${item.slug}`} className="flex-shrink-0">
            <div className="w-16 h-16 bg-gray-50 rounded-xl overflow-hidden border border-gray-100">
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Package size={20} className="text-gray-300" />
                </div>
              )}
            </div>
          </Link>

          {/* Details */}
          <div className="flex-1 min-w-0">
            <Link href={`/products/${item.slug}`}>
              <p className="text-sm font-semibold text-gray-900 hover:text-blue-600 transition-colors truncate">
                {item.name}
              </p>
            </Link>
            <div className="flex items-center gap-3 mt-1">
              <span className="text-xs text-gray-400">
                Qty: <span className="font-semibold text-gray-600">{item.quantity}</span>
              </span>
              <span className="text-gray-200">·</span>
              <span className="text-xs text-gray-400">
                ₹{item.price} each
              </span>
            </div>
          </div>

          {/* Total */}
          <div className="text-right flex-shrink-0">
            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-0.5">Total</p>
            <p className="text-sm font-bold text-gray-900">₹{item.total}</p>
          </div>
        </div>
      ))}
    </div>
  );
}