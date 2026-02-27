'use client';

import { Cart } from '../../types/cart';
import { ShoppingBag, Truck, Shield, Tag } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

interface OrderSummaryProps {
  cart: Cart;
  theme: any;
  shippingCost?: number;
  tax?: number;
}

export default function OrderSummary({
  cart,
  theme,
  shippingCost = 0,
  tax = 0,
}: OrderSummaryProps) {
  const isMagikPro = theme.name === 'magikpro';
  const subtotal = cart.subtotal;
  const calculatedTax = tax || Math.round(subtotal * 0.18);
  const calculatedShipping = shippingCost || (subtotal > 500 ? 0 : 40);
  const total = subtotal + calculatedTax + calculatedShipping;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-24">
      <h3 className="text-lg font-semibold mb-4 flex items-center">
        <ShoppingBag size={18} className="mr-2" />
        Order Summary
      </h3>

      {/* Items List */}
      <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
        {cart.items.map((item) => (
          <div key={item.productId} className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gray-100 rounded overflow-hidden shrink-0">
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <ShoppingBag size={16} className="text-gray-400" />
                </div>
              )}
            </div>
            <div className="flex-1">
              <Link
                href={`/products/${item.slug}`}
                className="text-sm font-medium text-gray-900 hover:text-blue-600 line-clamp-1"
              >
                {item.name}
              </Link>
              <p className="text-xs text-gray-500">
                Qty: {item.quantity} × ₹{item.price}
              </p>
            </div>
            <span className="text-sm font-semibold">
              ₹{item.price * item.quantity}
            </span>
          </div>
        ))}
      </div>

      {/* Price Breakdown */}
      <div className="space-y-2 pt-4 border-t border-gray-200">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Subtotal ({cart.totalItems} items)</span>
          <span className="font-medium">₹{subtotal}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Shipping</span>
          {calculatedShipping === 0 ? (
            <span className="text-green-600 font-medium">Free</span>
          ) : (
            <span className="font-medium">₹{calculatedShipping}</span>
          )}
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Tax (18% GST)</span>
          <span className="font-medium">₹{calculatedTax}</span>
        </div>
        <div className="flex justify-between text-base font-semibold pt-2 border-t border-gray-200">
          <span>Total</span>
          <span className="text-xl" style={{ color: theme.primary }}>
            ₹{total}
          </span>
        </div>
      </div>

      {/* Features */}
      <div className="mt-4 space-y-2 text-xs text-gray-500">
        <div className="flex items-center">
          <Truck size={14} className="mr-2" />
          <span>Free shipping on orders above ₹500</span>
        </div>
        <div className="flex items-center">
          <Shield size={14} className="mr-2" />
          <span>Secure payment guaranteed</span>
        </div>
        <div className="flex items-center">
          <Tag size={14} className="mr-2" />
          <span>Easy returns within 7 days</span>
        </div>
      </div>
    </div>
  );
}