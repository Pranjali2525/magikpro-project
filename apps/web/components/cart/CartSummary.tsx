'use client';

import { Cart } from '../../types/cart';
import Link from 'next/link';
import { ShoppingBag, ArrowRight, Tag, Shield, Truck, Sparkles } from 'lucide-react';
import { useState } from 'react';
import PromoCodeInput from '../promo/PromoCodeInput';
import { useSiteSettings } from '../../lib/hooks/useSiteSettings';

interface CartSummaryProps {
  cart: Cart;
  theme: any;
  onCheckout?: () => void;
  brand: string;
  appliedPromo?: {
    code: string;
    discountAmount: number;
    discountType: string;
    discountValue: number;
  } | null;
  onApplyPromo?: (discountAmount: number, finalTotal: number, promoData: any) => void;
  onRemovePromo?: () => void;
}

export default function CartSummary({ 
  cart, 
  theme, 
  onCheckout,
  brand,
  appliedPromo,
  onApplyPromo,
  onRemovePromo  
}: CartSummaryProps) {
  const [couponCode, setCouponCode] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const isMagikPro = theme.name === 'magikpro';

  const { settings, calculateShipping, calculateTax, formatCurrency } = useSiteSettings(brand);

  const subtotal = cart.subtotal;
  const shipping =  settings ? calculateShipping(subtotal) : (subtotal > 500 ? 0 : 40);
  const tax = settings ? calculateTax(subtotal) : Math.round(subtotal * 0.18);
  const discount = appliedPromo?.discountAmount || 0;
  const total = subtotal + shipping + tax - discount;

  const handleApplyPromo = (discountAmount: number, finalTotal: number, promoData: any) => {
    if (onApplyPromo) {
      onApplyPromo(discountAmount, finalTotal, promoData);
    }
  };

  const handleProceedToCheckout = () => {
  // Save promo data to sessionStorage before navigating
  if (appliedPromo) {
    sessionStorage.setItem('checkoutPromo', JSON.stringify(appliedPromo));
  }
  if (onCheckout) {
    onCheckout();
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
          <span className="font-medium text-gray-900">{formatCurrency(subtotal)}</span>
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Shipping</span>
          {shipping === 0 ? (
            <span className="text-green-600 font-medium flex items-center">
              <Truck size={14} className="mr-1" />
              Free
            </span>
          ) : (
            <span className="font-medium text-gray-900">{formatCurrency(shipping)}</span>
          )}
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Tax</span>
          <span className="font-medium text-gray-900">{formatCurrency(tax)}</span>
        </div>

        {discount > 0 && (
          <div className="flex justify-between text-sm text-green-600">
            <span className="flex items-center">
              <Sparkles size={14} className="mr-1" />
              Discount ({appliedPromo?.code})
            </span>
            <span>-{formatCurrency(discount)}</span>
          </div>
        )}

        <div className="border-t border-gray-200 pt-3 mt-3">
          <div className="flex justify-between">
            <span className="text-base font-semibold text-gray-900">Total</span>
            <span className="text-xl font-bold" style={{ color: theme.primary }}>{formatCurrency(total)}</span>
          </div>
          <p className="text-xs text-gray-500 mt-1">Inclusive of all taxes</p>
        </div>
      </div>

      {/* Coupon Code */}
       <div className="mb-4">
        <PromoCodeInput
          brand={brand}
          cartTotal={subtotal}
          onApply={handleApplyPromo}
          theme={theme}
        />
      </div>

      {/* Checkout Button */}
      <button
        onClick={handleProceedToCheckout}
        className={`w-full py-3 px-4 rounded-lg text-white font-semibold transition-colors mb-4 flex items-center justify-center space-x-2 shadow-md ${isMagikPro ? 'bg-blue-600 hover:bg-blue-700' : 'bg-emerald-600 hover:bg-emerald-700'}`}
      >
        <span>Proceed to Checkout</span>
        <ArrowRight size={18} />
      </button>

      {/* Features */}
      <div className="space-y-2 pt-4 border-t border-gray-200">
        <div className="flex items-center text-sm text-gray-600">
          <Truck size={16} className="mr-2 text-gray-400" />
          <span>
            {settings?.freeShippingEnabled 
              ? `Free shipping on orders above ${formatCurrency(settings.freeShippingMinAmount)}`
              : 'Free shipping on orders above ₹500'}
          </span>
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