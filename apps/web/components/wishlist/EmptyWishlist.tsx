'use client';

import Link from 'next/link';
import { Heart, ShoppingBag } from 'lucide-react';
import { motion } from 'framer-motion';

interface EmptyWishlistProps {
  theme: any;
}

export default function EmptyWishlist({ theme }: EmptyWishlistProps) {
  const isMagikPro = theme.name === 'magikpro';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center py-16 px-4"
    >
      <div className="relative inline-block">
        <div className={`w-24 h-24 rounded-full ${
          isMagikPro ? 'bg-blue-50' : 'bg-emerald-50'
        } flex items-center justify-center mx-auto mb-6`}>
          <Heart size={48} className={isMagikPro ? 'text-blue-200' : 'text-emerald-200'} />
        </div>
        <div className="absolute -top-2 -right-2 w-10 h-10 bg-red-500 rounded-full flex items-center justify-center text-white text-sm font-bold animate-bounce">
          0
        </div>
      </div>

      <h2 className="text-2xl font-bold text-gray-900 mb-3">
        Your wishlist is empty
      </h2>
      
      <p className="text-gray-500 mb-8 max-w-md mx-auto">
        Save your favorite items here and come back to them anytime!
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link
          href="/products"
          className={`inline-flex items-center justify-center space-x-2 px-6 py-3 rounded-lg text-white font-semibold transition-all transform hover:scale-105 shadow-lg ${
            isMagikPro ? 'bg-blue-600 hover:bg-blue-700' : 'bg-emerald-600 hover:bg-emerald-700'
          }`}
        >
          <ShoppingBag size={18} />
          <span>Browse Products</span>
        </Link>
      </div>

      {/* Feature Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto mt-12 pt-8 border-t border-gray-200">
        <div className="text-center">
          <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <Heart size={20} className="text-gray-600" />
          </div>
          <h3 className="font-medium text-gray-900 mb-1">Save Favorites</h3>
          <p className="text-sm text-gray-500">Heart the items you love</p>
        </div>
        <div className="text-center">
          <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <ShoppingBag size={20} className="text-gray-600" />
          </div>
          <h3 className="font-medium text-gray-900 mb-1">Quick Cart</h3>
          <p className="text-sm text-gray-500">Move items to cart anytime</p>
        </div>
        <div className="text-center">
          <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <svg className="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </div>
          <h3 className="font-medium text-gray-900 mb-1">Track Prices</h3>
          <p className="text-sm text-gray-500">Get notified on price drops</p>
        </div>
      </div>
    </motion.div>
  );
}