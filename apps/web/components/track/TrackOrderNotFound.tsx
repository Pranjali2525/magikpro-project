'use client';

import { motion } from 'framer-motion';
import { Package, Search, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

interface TrackOrderNotFoundProps {
  orderNumber?: string;
  onBack: () => void;
  theme: any;
}

export default function TrackOrderNotFound({ orderNumber, onBack, theme }: TrackOrderNotFoundProps) {
  const isMagikPro = theme.name === 'magikpro';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white rounded-2xl shadow-xl p-12 text-center"
    >
      <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <Package size={48} className="text-red-500" />
      </div>

      <h2 className="text-2xl font-bold text-gray-900 mb-3">Order Not Found</h2>
      
      {orderNumber ? (
        <p className="text-gray-600 mb-4">
          We couldn't find an order with number <span className="font-mono font-semibold">{orderNumber}</span>
        </p>
      ) : (
        <p className="text-gray-600 mb-4">
          We couldn't find the order you're looking for.
        </p>
      )}

      <p className="text-sm text-gray-500 mb-8">
        Please check the order number and try again, or contact support if you need assistance.
      </p>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <button
          onClick={onBack}
          className="inline-flex items-center justify-center space-x-2 px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
        >
          <ArrowLeft size={18} />
          <span>Try Again</span>
        </button>
        <Link
          href="/contact"
          className={`inline-flex items-center justify-center space-x-2 px-6 py-3 rounded-lg text-white transition-colors ${
            isMagikPro ? 'bg-blue-600 hover:bg-blue-700' : 'bg-emerald-600 hover:bg-emerald-700'
          }`}
        >
          <Search size={18} />
          <span>Contact Support</span>
        </Link>
      </div>
    </motion.div>
  );
}