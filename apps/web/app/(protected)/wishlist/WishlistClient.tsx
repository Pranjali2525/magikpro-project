'use client';

import { useState } from 'react';
import { useWishlistContext } from '../../../lib/context/WishlistContext';
import WishlistGrid from '../../../components/wishlist/WishlistGrid';
import EmptyWishlist from '../../../components/wishlist/EmptyWishlist';
import { Heart, Trash2, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

interface WishlistClientProps {
  theme: any;
  brand: string;
}

export default function WishlistClient({ theme, brand }: WishlistClientProps) {
  const { items, itemCount, isLoading, error, clearWishlist } = useWishlistContext();
  const [isClearing, setIsClearing] = useState(false);
  const isMagikPro = theme.name === 'magikpro';

  const handleClearWishlist = async () => {
    if (window.confirm('Are you sure you want to clear your entire wishlist?')) {
      setIsClearing(true);
      await clearWishlist();
      setIsClearing(false);
    }
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <div className="bg-red-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertCircle size={32} className="text-red-500" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Something went wrong</h2>
            <p className="text-gray-500">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  if (!isLoading && items.length === 0) {
    return <EmptyWishlist theme={theme} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center">
              <Heart className="mr-3 fill-red-500 text-red-500" size={28} />
              My Wishlist
            </h1>
            <p className="text-gray-500 mt-1">
              You have {itemCount} {itemCount === 1 ? 'item' : 'items'} saved
            </p>
          </div>

          {items.length > 0 && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleClearWishlist}
              disabled={isClearing}
              className="flex items-center space-x-2 px-4 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors disabled:opacity-50"
            >
              <Trash2 size={18} />
              <span>{isClearing ? 'Clearing...' : 'Clear Wishlist'}</span>
            </motion.button>
          )}
        </div>

        {/* Stats Bar */}
        {items.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-8"
          >
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{itemCount}</div>
                <div className="text-xs text-gray-500">Total Items</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">
                  ₹{items.reduce((sum, item) => sum + item.productSnapshot.price, 0)}
                </div>
                <div className="text-xs text-gray-500">Total Value</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {items.filter(item => item.productSnapshot.inStock).length}
                </div>
                <div className="text-xs text-gray-500">In Stock</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">
                  {items.filter(item => !item.productSnapshot.inStock).length}
                </div>
                <div className="text-xs text-gray-500">Out of Stock</div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Wishlist Grid */}
        <WishlistGrid items={items} isLoading={isLoading} theme={theme} />
      </div>
    </div>
  );
}