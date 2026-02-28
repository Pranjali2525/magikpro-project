'use client';

import { WishlistItem } from '../../types/wishlist';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Heart, ShoppingCart, Trash2, Package, AlertCircle } from 'lucide-react';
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
  const [showSuccess, setShowSuccess] = useState(false);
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
    
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2000);
    setIsMoving(false);
  };

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsMoving(true);
    await addToCart(item.productId, 1);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2000);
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

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-200"
    >
      {/* Wishlist Badge */}
      <div className="absolute top-4 left-4 z-10">
        <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full flex items-center space-x-1">
          <Heart size={12} className="fill-white" />
          <span>Wishlist</span>
        </span>
      </div>

      {/* Remove Button */}
      <button
        onClick={handleRemove}
        disabled={isRemoving}
        className="absolute top-4 right-4 z-10 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-md hover:shadow-lg transition-all hover:bg-red-50 group"
      >
        <Trash2 size={16} className="text-gray-600 group-hover:text-red-500 transition-colors" />
      </button>

      {/* Product Image */}
      <Link href={`/products/${item.productSnapshot.slug}`} className="block">
        <div className="aspect-square overflow-hidden bg-gray-100">
          {item.productSnapshot.image ? (
            <img
              src={item.productSnapshot.image}
              alt={item.productSnapshot.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Package size={48} className="text-gray-300" />
            </div>
          )}
        </div>
      </Link>

      {/* Product Details */}
      <div className="p-4">
        {/* Product Name */}
        <Link href={`/products/${item.productSnapshot.slug}`}>
          <h3 className="font-semibold text-gray-900 mb-1 hover:text-blue-600 transition-colors line-clamp-2">
            {item.productSnapshot.name}
          </h3>
        </Link>

        {/* Price */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-xl font-bold text-gray-900">
            ₹{item.productSnapshot.price}
          </span>
          
          {/* Stock Status */}
          {item.productSnapshot.inStock ? (
            <span className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded-full">
              In Stock
            </span>
          ) : (
            <span className="text-xs text-red-600 bg-red-50 px-2 py-1 rounded-full flex items-center space-x-1">
              <AlertCircle size={12} />
              <span>Out of Stock</span>
            </span>
          )}
        </div>

        {/* Added Date */}
        <p className="text-xs text-gray-400 mb-3">
          Added on {formatDate(item.addedAt)}
        </p>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2">
          <button
            onClick={handleMoveToCart}
            disabled={isMoving || !item.productSnapshot.inStock}
            className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all flex items-center justify-center space-x-2 ${
              !item.productSnapshot.inStock
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : isMagikPro
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-emerald-600 text-white hover:bg-emerald-700'
            }`}
          >
            {isMoving ? (
              <span>Moving...</span>
            ) : showSuccess ? (
              <>
                <ShoppingCart size={14} />
                <span>Added!</span>
              </>
            ) : (
              <>
                <ShoppingCart size={14} />
                <span>Move to Cart</span>
              </>
            )}
          </button>

          <button
            onClick={handleAddToCart}
            disabled={isMoving || !item.productSnapshot.inStock}
            className={`py-2 px-3 rounded-lg text-sm font-medium transition-all border ${
              !item.productSnapshot.inStock
                ? 'border-gray-200 text-gray-300 cursor-not-allowed'
                : 'border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
          >
            Add
          </button>
        </div>
      </div>
    </motion.div>
  );
}