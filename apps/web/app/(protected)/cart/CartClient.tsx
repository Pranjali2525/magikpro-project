"use client";

import { useEffect, useState } from "react";
import { Cart } from "../../../types/cart";
import { useCartContext } from "../../../lib/context/CartContext";
import CartItemComponent from "../../../components/cart/CartItem";
import CartSummary from "../../../components/cart/CartSummary";
import EmptyCart from "../../../components/cart/EmptyCart";
import CartSkeleton from "../../../components/cart/CartSkeleton";
import Link from "next/link";
import { ArrowLeft, ShoppingCart } from "lucide-react";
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

  return (
    <div className="min-h-screen bg-gray-50 pt-5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold text-gray-900 flex items-center">
              <ShoppingCart className="mr-2" size={24} />
              My Cart ({cart.totalItems}{" "}
              {cart.totalItems === 1 ? "item" : "items"})
            </h1>
          </div>
          <Link
            href="/products"
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft size={18} />
            <span>Continue Shopping</span>
          </Link>

          {/* Optional: you can put something on the right later (e.g. total summary on desktop) */}
        </div>

        {/* Cart Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
  {items.map((item) => (
    <CartItemComponent
      key={item.productId}
      item={item}
      theme={theme}
    />
  ))}
</div>
          </div>

          {/* Cart Summary */}
          <div className="lg:col-span-1">
            <CartSummary
              cart={cart}
              theme={theme}
              onCheckout={handleCheckout}
              brand={brand}
              appliedPromo={appliedPromo}
              onApplyPromo={handleApplyPromo}
              onRemovePromo={handleRemovePromo}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
