'use client';

import { Cart } from '../../types/cart';
import Link from 'next/link';
import { ShoppingBag, ArrowRight, ShieldCheck, Truck, Sparkles, CheckCircle, Tag, X, ArrowLeft } from 'lucide-react';
import { useState, useEffect } from 'react';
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

  // Handle client-side only rendering for dates to prevent hydration mismatch
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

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

  const freeShippingMin = settings?.freeShippingMinAmount || 500;
  const toFreeShipping = Math.max(0, freeShippingMin - subtotal);
  const primaryColor = theme?.primary || '#2563eb';

  const deliveryDateRange = mounted ? (() => {
    const start = new Date();
    start.setDate(start.getDate() + 3);
    const end = new Date();
    end.setDate(end.getDate() + 5);
    const fmt = (d: Date) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    return `${fmt(start)} - ${fmt(end)}`;
  })() : '...';

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm sticky top-24">
      <div className="mb-6 pb-4 border-b border-slate-100">
        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2.5">
          <ShoppingBag size={22} strokeWidth={2} style={{ color: primaryColor }} />
          Order Summary
        </h2>
      </div>

      <div className="space-y-3 text-sm mb-6">
        <div className="flex justify-between text-slate-600">
          <span>Subtotal</span>
          <span className="font-medium text-slate-900">{formatCurrency(subtotal)}</span>
        </div>
        <div className="flex justify-between text-slate-600">
          <span>Shipping</span>
          {shipping <= 0 ? (
            <span className="font-medium text-emerald-600 flex items-center gap-1"><Sparkles size={12} /> Free</span>
          ) : (
            <span className="font-medium text-slate-900">{formatCurrency(shipping)}</span>
          )}
        </div>
        <div className="flex justify-between text-slate-600">
          <span>Tax</span>
          <span className="font-medium text-slate-900">{formatCurrency(tax)}</span>
        </div>

        {discount > 0 && (
          <div className="flex justify-between text-emerald-600 font-medium bg-emerald-50/50 rounded-lg px-2 py-1.5 -mx-2 border border-emerald-100">
            <span className="flex items-center gap-1"><Sparkles size={14} /> Discount</span>
            <span>-{formatCurrency(discount)}</span>
          </div>
        )}
      </div>

      <div className="border-t border-dashed border-slate-200 pt-4 mb-6">
        <div className="flex justify-between items-end">
          <div>
            <span className="text-base font-bold text-slate-800">Total Amount</span>
            <p className="text-xs text-slate-400 mt-1">Inclusive of all taxes</p>
          </div>
          <span className="text-3xl font-bold tracking-tight" style={{ color: primaryColor }}>{formatCurrency(total)}</span>
        </div>
      </div>

      <div className="mb-6">
        {toFreeShipping > 0 && settings?.freeShippingEnabled ? (
          <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
            <div className="flex items-center gap-2 text-xs text-slate-600 mb-2">
              <Truck size={14} />
              <span>Add <strong className="text-slate-900">{formatCurrency(toFreeShipping)}</strong> for free shipping</span>
            </div>
            <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
              <div 
                className="h-full rounded-full transition-all duration-500"
                style={{ 
                  width: `${Math.min(100, (subtotal / freeShippingMin) * 100)}%`,
                  backgroundColor: primaryColor 
                }}
              />
            </div>
          </div>
        ) : settings?.freeShippingEnabled && (
            <div className="bg-emerald-50 rounded-xl p-3 border border-emerald-100 flex items-center justify-center gap-2 text-xs text-emerald-700 font-medium shadow-sm">
              <CheckCircle size={14} />
              <span className="font-semibold">You've unlocked FREE shipping!</span>
            </div>
        )}
      </div>

      <div className="mb-6">
        {appliedPromo ? (
          <div className="bg-emerald-50/40 rounded-xl p-3 border-2 border-dashed border-emerald-200 text-sm relative group transition-colors hover:bg-emerald-50/60">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                 <div className="bg-emerald-100 text-emerald-600 p-1.5 rounded-md">
                    <Tag size={16} />
                 </div>
                 <div>
                    <p className="text-[10px] uppercase tracking-wider font-semibold text-emerald-800">Coupon Applied</p>
                    <p className="font-mono font-bold text-emerald-700 text-base leading-none mt-0.5">{appliedPromo.code}</p>
                 </div>
              </div>
              <button 
                onClick={onRemovePromo} 
                className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
                title="Remove coupon"
              >
                <X size={16} />
              </button>
            </div>
          </div>
        ) : (
          <PromoCodeInput brand={brand} cartTotal={subtotal} onApply={handleApplyPromo} theme={theme} />
        )}
      </div>

      <button
        onClick={handleProceedToCheckout}
        style={{ backgroundColor: primaryColor, boxShadow: `0 4px 14px 0 ${primaryColor}40` }}
        className="group w-full rounded-xl py-4 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0 active:opacity-90 flex items-center justify-center gap-2 overflow-hidden relative"
      >
        Proceed to Checkout <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
      </button>

      <div className="text-center mt-4">
        <Link 
          href="/products" 
          className="text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors inline-flex items-center gap-1.5 group/link"
        >
          <ArrowLeft size={14} className="transition-transform group-hover/link:-translate-x-1" />
          Continue Shopping
        </Link>
      </div>

      <div className="mt-6 space-y-3 pt-6 border-t border-slate-100">
        <div className="flex items-start gap-3 text-xs text-slate-500">
            <ShieldCheck size={16} className="shrink-0 text-emerald-500" />
            <span className="leading-relaxed">Guaranteed safe & secure checkout.</span>
        </div>
        <div className="flex items-start gap-3 text-xs text-slate-500">
            <Truck size={16} className="shrink-0 text-slate-400" />
            <span className="leading-relaxed">Estimated delivery: <span className="font-semibold text-slate-700">{deliveryDateRange}</span></span>
        </div>
      </div>
    </div>

  );
}   