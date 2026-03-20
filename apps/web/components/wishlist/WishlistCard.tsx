'use client';

import { WishlistItem } from '../../types/wishlist';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Heart, ShoppingCart, Trash2, Package, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { useWishlistContext } from '../../lib/context/WishlistContext';
import { useCartContext } from '../../lib/context/CartContext';

interface WishlistCardProps {
  item: WishlistItem;
  index: number;
  theme: any;
}

export default function WishlistCard({ item, index, theme }: WishlistCardProps) {
  const [isRemoving, setIsRemoving] = useState(false);
  const [isMoving, setIsMoving] = useState(false);
  const { removeFromWishlist, moveToCart } = useWishlistContext();
  const { addToCart } = useCartContext();
  const isMagikPro = theme.name === 'magikpro';

  const handleRemove = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsRemoving(true);
    await removeFromWishlist(item.productId);
    // Component will unmount, no need to reset state
  };

  const handleMoveToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!item.productSnapshot.inStock) return;
    setIsMoving(true);

    await moveToCart(item.productId);
    await addToCart(item.productId, 1);

    // Component will unmount, no need to reset state
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const primaryColor = isMagikPro ? 'bg-blue-600' : 'bg-emerald-600';
  const primaryText = isMagikPro ? 'text-blue-600' : 'text-emerald-600';
  const primaryColorHover = isMagikPro ? 'hover:bg-blue-700' : 'hover:bg-emerald-700';
  const primaryGlow = isMagikPro ? 'hover:shadow-blue-500/20' : 'hover:shadow-emerald-500/20';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.3 } }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:shadow-xl ${primaryGlow} border border-slate-200 curosor-pointer`}
    >
      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden bg-slate-100">
        <Link href={`/products/${item.productSnapshot.slug}`} className="block h-full w-full">
          {item.productSnapshot.image ? (
            <img
              src={item.productSnapshot.image}
              alt={item.productSnapshot.name}
              className="h-full w-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-slate-300">
              <Package size={40} strokeWidth={1.5} />
            </div>
          )}
        </Link>

        {/* Out of Stock Overlay */}
        {!item.productSnapshot.inStock && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/60 backdrop-blur-[2px]">
            <span className="rounded-full bg-slate-900/80 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm">
              Out of Stock
            </span>
          </div>
        )}

        {/* Wishlist Heart Badge */}
        <div className="absolute left-3 top-3 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-red-500 shadow-md backdrop-blur-sm">
          <Heart size={16} className="fill-current" />
        </div>

        {/* Remove Button */}
        <button
          onClick={handleRemove}
          disabled={isRemoving || isMoving}
          className="absolute right-3 top-3 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-slate-500 shadow-md backdrop-blur-sm transition-all hover:scale-110 hover:bg-red-500 hover:text-white disabled:opacity-50"
          title="Remove from wishlist"
        >
          {isRemoving ? <Loader2 size={16} className="animate-spin" /> : <Trash2 size={16} />}
        </button>

        {/* Move to Cart Button on Hover */}
        <div className="absolute inset-x-4 bottom-4 z-20 translate-y-[150%] opacity-0 transition-all duration-300 ease-in-out group-hover:translate-y-0 group-hover:opacity-100">
          <button
            onClick={handleMoveToCart}
            disabled={isMoving || !item.productSnapshot.inStock}
            className={`flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold text-white shadow-lg transition-all active:scale-95 disabled:cursor-not-allowed disabled:bg-slate-400 ${primaryColor} ${primaryColorHover}`}
          >
            {isMoving ? (
              <Loader2 size={18} className="animate-spin" />
            ) : (
              <ShoppingCart size={18} />
            )}
            <span>Move to Cart</span>
          </button>
        </div>
      </div>

      {/* Product Details */}
      <div className="flex flex-1 flex-col p-4">
        <Link href={`/products/${item.productSnapshot.slug}`} className="block">
          <h3 className="mb-1 line-clamp-2 font-bold text-slate-800 transition-colors hover:text-blue-600">
            {item.productSnapshot.name}
          </h3>
        </Link>
        <div className="mt-auto flex items-end justify-between pt-2">
          <div className="flex flex-col">
            <span className={`text-xl font-bold ${primaryText}`}>
              {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(item.productSnapshot.price)}
            </span>
            <span className="mt-1 text-xs text-slate-400">
              Added: {formatDate(item.addedAt)}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}