'use client';

import { OrderItem } from '../../types/orders';
import Link from 'next/link';
import { Package } from 'lucide-react';

interface OrderItemsProps {
  items: OrderItem[];
}

export default function OrderItems({ items }: OrderItemsProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold mb-4">Order Items</h3>
      
      <div className="space-y-4">
        {items.map((item, index) => (
          <div key={index} className="flex items-center space-x-4 py-4 border-b border-gray-100 last:border-0">
            {/* Product Image */}
            <Link href={`/products/${item.slug}`} className="shrink-0">
              <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden">
                {item.image ? (
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Package size={24} className="text-gray-400" />
                  </div>
                )}
              </div>
            </Link>

            {/* Product Details */}
            <div className="flex-1">
              <Link href={`/products/${item.slug}`}>
                <h4 className="font-medium text-gray-900 hover:text-blue-600 transition-colors">
                  {item.name}
                </h4>
              </Link>
              <div className="flex items-center space-x-4 mt-1">
                <span className="text-sm text-gray-500">Qty: {item.quantity}</span>
                <span className="text-sm text-gray-500">₹{item.price} each</span>
              </div>
            </div>

            {/* Total */}
            <div className="text-right">
              <p className="text-sm text-gray-500">Total</p>
              <p className="text-lg font-semibold text-gray-900">₹{item.total}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Reorder Button */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <button
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
        >
          Reorder All Items
        </button>
      </div>
    </div>
  );
}