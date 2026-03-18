'use client';

import { WishlistItem } from '../../types/wishlist';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Trash2, Package, AlertCircle, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { useWishlistContext } from '../../lib/context/WishlistContext';
import { useCartContext } from '../../lib/context/CartContext';
import Image from 'next/image';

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
    setIsRemoving(false);
  };

  const handleMoveToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsMoving(true);
    
    // Move from wishlist
    await moveToCart(item.productId);
    
    // Add to cart
    await addToCart(item.productId, 1);
    
    // The component will likely be unmounted by the parent, but we'll set state just in case.
    setIsMoving(false);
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
  const primaryColorHover = isMagikPro ? 'hover:bg-blue-700' : 'hover:bg-emerald-700';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      layout
      className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100"
    >
      {/* Product Image */}
      <Link href={`/products/${item.productSnapshot.slug}`} className="block">
        <div className="aspect-square overflow-hidden bg-gray-100 relative">
          {item.productSnapshot.image ? (
            <img
              src={item.productSnapshot.image}
              alt={item.productSnapshot.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Package size={48} className="text-gray-300" />
            </div>
          )}

          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Remove Button on Hover */}
          <motion.button
            onClick={handleRemove}
            disabled={isRemoving}
            className="absolute top-3 right-3 z-10 p-2 bg-white/80 backdrop-blur-sm rounded-full shadow-md hover:shadow-lg transition-all hover:bg-red-50 opacity-0 group-hover:opacity-100"
            aria-label="Remove from wishlist"
          >
            {isRemoving 
              ? <Loader2 size={18} className="animate-spin text-gray-600" />
              : <Trash2 size={18} className="text-gray-600 group-hover:text-red-500 transition-colors" />
            }
          </motion.button>

          <div className="absolute bottom-0 left-0 right-0 p-4 bg-linear-to-t from-black/50 to-transparent">
             <h3 className="font-semibold text-white text-lg leading-tight shadow-black/50 [text-shadow:0_1px_3px_var(--tw-shadow-color)] line-clamp-2">
                {item.productSnapshot.name}
             </h3>
          </div>
        </div>
      </Link>

      {/* Product Details */}
      <div className="p-4">
        {/* Price */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-xl font-bold text-gray-900">
            ₹{item.productSnapshot.price}
          </span>
          
          {/* Stock Status */}
          <div className={`flex items-center gap-1.5 text-xs font-medium ${item.productSnapshot.inStock ? 'text-green-600' : 'text-red-500'}`}>
            <span className={`w-2 h-2 rounded-full ${item.productSnapshot.inStock ? 'bg-green-500' : 'bg-red-500'}`}></span>
            {item.productSnapshot.inStock ? (
              <span>In Stock</span>
            ) : (
              <span>Out of Stock</span>
            )}
          </div>
        </div>

        {/* Added Date */}
        <p className="text-xs text-gray-400 mb-4">
          Added on {formatDate(item.addedAt)}
        </p>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2">
          <button
            onClick={handleMoveToCart}
            disabled={isMoving || !item.productSnapshot.inStock}
            className={`w-full py-2.5 px-3 rounded-lg text-sm font-semibold transition-all flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed ${
              !item.productSnapshot.inStock
                ? 'bg-gray-100 text-gray-400'
                : `text-white ${primaryColor} ${primaryColorHover}`
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isMoving ? "moving" : "idle"}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="flex items-center justify-center gap-2"
              >
                {isMoving ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    <span>Moving...</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart size={16} />
                    <span>Move to Cart</span>
                  </>
                )}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>
    </motion.div>
  );
}