"use client";

import { useEffect, useState } from "react";
import { Cart } from "../../../types/cart";
import { useCartContext } from "../../../lib/context/CartContext";
import CartItemComponent from "../../../components/cart/CartItem";
import CartSummary from "../../../components/cart/CartSummary";
import EmptyCart from "../../../components/cart/EmptyCart";
import CartSkeleton from "../../../components/cart/CartSkeleton";
import Link from "next/link";
import { ArrowLeft, ShoppingBag, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

interface CartClientProps {
  initialCart: Cart | null;
  theme: any;
  brand: string;
}

export default function CartClient({
  initialCart,
  theme,
  brand,
}: CartClientProps) {
  const { cart, items, isLoading, refreshCart } = useCartContext();
  const router = useRouter();

  const [appliedPromo, setAppliedPromo] = useState<{
    code: string;
    discountAmount: number;
    discountType: string;
    discountValue: number;
  } | null>(null);

  const handleApplyPromo = (discountAmount: number, finalTotal: number, promoData: any) => {
    setAppliedPromo({
      code: promoData.code,
      discountAmount,
      discountType: promoData.discountType,
      discountValue: promoData.discountValue
    });
  };

  const handleRemovePromo = () => {
    setAppliedPromo(null);
  };

  const handleCheckout = () => {
    router.push("/checkout");
  };

  if (isLoading) {
    return <CartSkeleton />;
  }

  if (!cart || items.length === 0) {
    return <EmptyCart theme={theme} />;
  }

  const primaryColor = theme?.primary || '#2563eb';
  const isMagikPro = brand === 'magikpro';

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="min-h-screen bg-gray-50 py-8 sm:py-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={{ hidden: { opacity: 0, y: -20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8 pb-6 border-b border-slate-200"
        >
          <div>
            <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3 mb-2">
              <ShoppingBag size={32} className="text-slate-800" strokeWidth={2.5} />
              Shopping Cart
              <span
                className="text-sm font-bold px-3 py-0.5 rounded-full text-white shadow-sm"
                style={{ backgroundColor: primaryColor }}
              >
                {cart.totalItems}
              </span>
            </h1>
            <p className="text-sm text-slate-500 flex items-center gap-1.5 font-medium">
              <ShieldCheck size={16} className="text-emerald-600" />
              Secure checkout with money-back guarantee
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <motion.div
            className="lg:col-span-8 space-y-4"
            variants={{
              visible: { transition: { staggerChildren: 0.07, delayChildren: 0.2 } },
            }}
          >
            <AnimatePresence>
              {items.map((item) => (
                <motion.div
                  key={item.productId}
                  layout
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 },
                    exit: { opacity: 0, x: -50, scale: 0.95, transition: { duration: 0.3 } },
                  }}
                  className="origin-left"
                >
                  <CartItemComponent
                    item={item}
                    theme={theme}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
            <div className="pt-2">
              <Link
                href="/products"
                className={`group inline-flex items-center gap-2 rounded-lg border-2 px-5 py-2.5 text-sm font-semibold shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md ${
                  isMagikPro
                    ? "border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
                    : "border-emerald-600 text-emerald-600 hover:bg-emerald-600 hover:text-white"
                }`}
              >
                <ArrowLeft
                  size={16}
                  className="transition-transform group-hover:-translate-x-1"
                />
                Continue Shopping
              </Link>
            </div>
          </motion.div>

          <motion.div
            className="lg:col-span-4"
            variants={{ hidden: { opacity: 0, x: 20 }, visible: { opacity: 1, x: 0, transition: { duration: 0.5, delay: 0.4 } } }}
          >
            <CartSummary
              cart={cart}
              theme={theme}
              onCheckout={handleCheckout}
              brand={brand}
              appliedPromo={appliedPromo}
              onApplyPromo={handleApplyPromo}
              onRemovePromo={handleRemovePromo}
            />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
