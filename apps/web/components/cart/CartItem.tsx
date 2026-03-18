"use client";

import { CartItem } from "../../types/cart";
import Link from "next/link";
import { Minus, Plus, Trash2, ImageOff, Loader2, CheckCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { useCartContext } from "../../lib/context/CartContext";
import { useDebounce } from "../../lib/hooks/useDebounce";

interface CartItemProps {
  item: CartItem;
  theme: any;
}

export default function CartItemComponent({ item, theme }: CartItemProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [imageError, setImageError] = useState(false);
  const { updateQuantity, removeFromCart } = useCartContext();

  const [localQuantity, setLocalQuantity] = useState(item.quantity);
  const debouncedQuantity = useDebounce(localQuantity, 500);
  const [highlight, setHighlight] = useState(false);

  useEffect(() => {
    if (debouncedQuantity !== item.quantity) {
      setIsUpdating(true);
      updateQuantity(item.productId, debouncedQuantity);
    }
  }, [debouncedQuantity, item.quantity, item.productId, updateQuantity]);

  useEffect(() => {
    if (isUpdating && item.quantity === localQuantity) {
      setIsUpdating(false);
    }
  }, [item.quantity, localQuantity, isUpdating]);

  useEffect(() => {
    if (localQuantity !== item.quantity) {
      setHighlight(true);
      const timer = setTimeout(() => setHighlight(false), 400);
      return () => clearTimeout(timer);
    }
  }, [localQuantity, item.quantity]);

  const handleRemove = async () => {
    setIsDeleting(true);
    await removeFromCart(item.productId);
  };

  const isInteractive = !isDeleting && !isUpdating;

  return (
    <div className={`
      bg-white rounded-xl border border-slate-200 p-4 shadow-sm 
      transition-all duration-300 group
      ${!isInteractive ? 'opacity-50 grayscale pointer-events-none' : 'hover:shadow-lg hover:border-slate-300'}
    `}>
      <div className="flex gap-4">
        {/* Image */}
        <Link href={`/products/${item.slug}`} className="block shrink-0">
          <div className="w-24 h-24 rounded-lg overflow-hidden bg-slate-100 border border-slate-200 relative">
            {item.image && !imageError ? (
              <img
                src={item.image}
                alt={item.name}
                sizes="96px"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="flex w-full h-full items-center justify-center bg-slate-50 text-slate-400">
                <ImageOff size={30} strokeWidth={1.5} />
              </div>
            )}
          </div>
        </Link>

        {/* Details */}
        <div className="flex flex-1 flex-col">
          {/* Top section: Name and Remove button */}
          <div className="flex justify-between items-start">
            <Link href={`/products/${item.slug}`} className="pr-4">
              <h3 className="font-semibold text-slate-800 hover:text-blue-600 transition-colors line-clamp-2">
                {item.name}
              </h3>
              {/* TODO: Add variant information to the CartItem type and display it here.
              {item.variant && (
                <p className="text-sm text-slate-500 mt-0.5">
                  {`${item.variant.name}: ${item.variant.value}`}
                </p>
              )} */}
            </Link>
            <button 
              onClick={handleRemove} 
              disabled={!isInteractive} 
              className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all disabled:opacity-50 shrink-0" 
              title="Remove item">
              {isDeleting ? <Loader2 size={18} className="animate-spin" /> : <Trash2 size={18} />}
            </button>
          </div>

          {/* Middle section: Price and stock */}
          <p className="text-sm text-slate-500 mt-1 tabular-nums">
            {new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(item.price)}
          </p>
          <p className="text-xs text-emerald-600 font-medium mt-1 flex items-center gap-1.5">
            <CheckCircle size={14} />
            In Stock
          </p>

          {/* Bottom section: Quantity and Total */}
          <div className="flex items-end justify-between mt-auto pt-2">
            <div className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50/50 shadow-sm transition-shadow group-hover:shadow-md">
              <button
                onClick={() => setLocalQuantity((q) => Math.max(1, q - 1))}
                disabled={localQuantity <= 1 || !isInteractive}
                className="h-8 w-8 text-slate-500 hover:text-blue-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed rounded-l-full hover:bg-slate-200/60"
              >
                <Minus size={16} className="mx-auto" />
              </button>
              <div className="w-10 text-center text-sm font-bold text-slate-900 tabular-nums flex items-center justify-center">
                {isUpdating 
                  ? <Loader2 size={16} className="animate-spin text-slate-400" /> 
                  : <span>{localQuantity}</span>
                }
              </div>
              <button
                onClick={() => setLocalQuantity((q) => q + 1)}
                disabled={!isInteractive}
                className="h-8 w-8 text-slate-500 hover:text-blue-600 transition-colors disabled:opacity-40 rounded-r-full hover:bg-slate-200/60"
              >
                <Plus size={16} className="mx-auto" />
              </button>
            </div>
            <div className="flex items-center">
              <span className={`
                font-semibold text-slate-800 tabular-nums transition-all duration-300
                ${highlight ? 'text-emerald-500 scale-110' : ''}
              `}>
                {new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(item.price * localQuantity)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
