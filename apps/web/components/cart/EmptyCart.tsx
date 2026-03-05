"use client";

import Link from "next/link";
import { ShoppingBag, ArrowLeft } from "lucide-react";

interface EmptyCartProps {
  theme: any;
}

export default function EmptyCart({ theme }: EmptyCartProps) {
  const isMagikPro = theme.name === "magikpro";

  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center max-w-md mx-auto px-4">
        <div className="mb-8 relative">
          <ShoppingBag size={80} className="text-gray-200 mx-auto" />
        </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-3">
          Your cart is empty
        </h2>
        <p className="text-gray-600 mb-10 max-w-sm mx-auto">
          Looks like you haven't added anything to your cart yet. Start
          exploring!
        </p>

        <div className="space-y-3">
          <Link
            href="/products"
            className={`inline-flex items-center justify-center space-x-2 w-full px-6 py-3 rounded-lg text-white font-semibold transition-colors ${isMagikPro ? "bg-blue-600 hover:bg-blue-700" : "bg-emerald-600 hover:bg-emerald-700"}`}
          >
            <span>Continue Shopping</span>
          </Link>

          <Link
            href="/"
            className="inline-flex items-center justify-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft size={16} />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
