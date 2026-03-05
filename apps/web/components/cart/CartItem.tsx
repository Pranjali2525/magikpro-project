"use client";

import { CartItem } from "../../types/cart";
import Link from "next/link";
import { Minus, Plus, Trash2, ImageOff } from "lucide-react";
import { useState } from "react";
import { useCartContext } from "../../lib/context/CartContext";
import { useDebounce } from "../../lib/hooks/useDebounce";
import { useEffect } from "react";
import Image from "next/image";

interface CartItemProps {
  item: CartItem;
  theme: any;
}

export default function CartItemComponent({ item, theme }: CartItemProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [imageError, setImageError] = useState(false);
  const { updateQuantity, removeFromCart } = useCartContext();
  const isMagikPro = theme.name === "magikpro";

  const [localQuantity, setLocalQuantity] = useState(item.quantity);
  const debouncedQuantity = useDebounce(localQuantity, 500);

  useEffect(() => {
    if (debouncedQuantity !== item.quantity) {
      updateQuantity(item.productId, debouncedQuantity);
    }
  }, [debouncedQuantity]);

  const handleRemove = async () => {
    setIsDeleting(true);
    await removeFromCart(item.productId);
    setIsDeleting(false);
  };

  return (
    <div className="flex flex-col sm:flex-row items-center gap-4 p-4 bg-white border border-gray-200 rounded-lg">
      {/* Product Image */}
      <Link href={`/products/${item.slug}`} className="shrink-0">
        <div className="w-28 h-28 sm:w-32 sm:h-32 bg-gray-100 rounded-lg overflow-hidden">
          {item.image && !imageError ? (
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <ImageOff size={24} className="text-gray-400" />
            </div>
          )}
        </div>
      </Link>

      {/* Product Details */}
      <div className="flex-1">
        <Link href={`/products/${item.slug}`}>
          <h3 className="text-base font-semibold text-gray-900 hover:text-blue-600 transition-colors">
            {item.name}
          </h3>
        </Link>
        <p className="text-sm text-gray-600 mt-1">₹{item.price}</p>
      </div>

      {/* Quantity Controls */}
      <div className="flex items-center space-x-2">
        <button
          onClick={() => setLocalQuantity((q) => Math.max(1, q - 1))}
          disabled={item.quantity <= 1}
          className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-md hover:bg-gray-50 hover:border-gray-400 disabled:opacity-40 disabled:hover:bg-white transition-colors"
        >
          <Minus size={16} strokeWidth={2.5} />
        </button>

        <span className="w-10 text-center font-medium text-gray-900">
          {localQuantity}
        </span>

        <button
          onClick={() => setLocalQuantity((q) => q + 1)}
          className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-md hover:bg-gray-50 hover:border-gray-400 transition-colors"
        >
          <Plus size={16} strokeWidth={2.5} />
        </button>
      </div>

      {/* Price & Remove */}
      <div className="flex items-center justify-between sm:justify-end gap-6 sm:gap-8 w-full sm:w-auto">
        {/* Price stays left or centered on mobile, right on desktop */}
        <span className="text-lg font-semibold text-gray-900 whitespace-nowrap">
          ₹{(item.price * item.quantity).toLocaleString("en-IN")}
        </span>

        {/* Trash moved away */}
        <button
          onClick={handleRemove}
          disabled={isDeleting}
          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors disabled:opacity-40"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
}
