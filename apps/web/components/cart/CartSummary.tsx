'use client';

import { Cart } from '../../types/cart';
import Link from 'next/link';
import { ShoppingBag, ArrowRight, Tag, Shield, Truck } from 'lucide-react';
import { useState } from 'react';

interface CartSummaryProps {
  cart: Cart;
  theme: any;
  onCheckout?: () => void;
}

export default function CartSummary({ cart, theme, onCheckout }: CartSummaryProps) {
  const [couponCode, setCouponCode] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const isMagikPro = theme.name === 'magikpro';

  const subtotal = cart.subtotal;
  const shipping = subtotal > 500 ? 0 : 40;
  const tax = Math.round(subtotal * 0.18); // 18% GST
  const discount = couponApplied ? Math.round(subtotal * 0.1) : 0; // 10% off if coupon applied
  const total = subtotal + shipping + tax - discount;

  const handleApplyCoupon = () => {
    if (couponCode.toUpperCase() === 'SAVE10') {
      setCouponApplied(true);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-24">
      <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
        <ShoppingBag size={18} className="mr-2" />
        Order Summary
      </h2>

      {/* Price Breakdown */}
      <div className="space-y-3 mb-4">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Subtotal ({cart.totalItems} items)</span>
          <span className="font-medium text-gray-900">₹{subtotal}</span>
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Shipping</span>
          {shipping === 0 ? (
            <span className="text-green-600 font-medium">Free</span>
          ) : (
            <span className="font-medium text-gray-900">₹{shipping}</span>
          )}
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Tax (18% GST)</span>
          <span className="font-medium text-gray-900">₹{tax}</span>
        </div>

        {discount > 0 && (
          <div className="flex justify-between text-sm text-green-600">
            <span>Discount (SAVE10)</span>
            <span>-₹{discount}</span>
          </div>
        )}

        <div className="border-t border-gray-200 pt-3 mt-3">
          <div className="flex justify-between">
            <span className="text-base font-semibold text-gray-900">Total</span>
            <span className="text-xl font-bold text-gray-900">₹{total}</span>
          </div>
          <p className="text-xs text-gray-500 mt-1">Inclusive of all taxes</p>
        </div>
      </div>

      {/* Coupon Code */}
      <div className="mb-4">
        <div className="flex space-x-2">
          <input
            type="text"
            value={couponCode}
            onChange={(e) => setCouponCode(e.target.value)}
            placeholder="Coupon code"
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-500 text-sm"
            disabled={couponApplied}
          />
          <button
            onClick={handleApplyCoupon}
            disabled={couponApplied || !couponCode}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              couponApplied
                ? 'bg-green-100 text-green-700 cursor-default'
                : isMagikPro
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-emerald-600 text-white hover:bg-emerald-700'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            {couponApplied ? 'Applied' : 'Apply'}
          </button>
        </div>
        {!couponApplied && (
          <p className="text-xs text-gray-500 mt-2">Try "SAVE10" for 10% off</p>
        )}
      </div>

      {/* Checkout Button */}
      <button
        onClick={onCheckout}
        className={`w-full py-3 px-4 rounded-lg text-white font-semibold transition-all transform hover:scale-[1.02] shadow-lg mb-4 flex items-center justify-center space-x-2 ${
          isMagikPro ? 'bg-blue-600 hover:bg-blue-700' : 'bg-emerald-600 hover:bg-emerald-700'
        }`}
      >
        <span>Proceed to Checkout</span>
        <ArrowRight size={18} />
      </button>

      {/* Features */}
      <div className="space-y-2 pt-4 border-t border-gray-200">
        <div className="flex items-center text-sm text-gray-600">
          <Truck size={16} className="mr-2 text-gray-400" />
          <span>Free shipping on orders above ₹500</span>
        </div>
        <div className="flex items-center text-sm text-gray-600">
          <Shield size={16} className="mr-2 text-gray-400" />
          <span>Secure payment & COD available</span>
        </div>
        <div className="flex items-center text-sm text-gray-600">
          <Tag size={16} className="mr-2 text-gray-400" />
          <span>7 days easy returns</span>
        </div>
      </div>
    </div>
  );
}