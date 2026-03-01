'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Package, Search, ArrowRight, Truck } from 'lucide-react';

interface TrackOrderFormProps {
  onTrack: (orderNumber: string) => void;
  isLoading: boolean;
  theme: any;
}

export default function TrackOrderForm({ onTrack, isLoading, theme }: TrackOrderFormProps) {
  const [orderNumber, setOrderNumber] = useState('');
  const [error, setError] = useState('');
  const isMagikPro = theme.name === 'magikpro';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!orderNumber.trim()) {
      setError('Please enter your order number');
      return;
    }
    
    setError('');
    onTrack(orderNumber.trim());
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl shadow-xl p-8"
    >
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-blue-50 mb-4">
          <Package size={32} className="text-blue-600" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Track Your Order</h1>
        <p className="text-gray-600">
          Enter your order number to track your package
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Order Number
          </label>
          <div className="relative">
            <input
              type="text"
              value={orderNumber}
              onChange={(e) => setOrderNumber(e.target.value)}
              placeholder="e.g., MAG2502271234"
              className={`w-full px-4 py-4 border rounded-xl focus:outline-none focus:ring-2 transition-colors text-lg ${
                error
                  ? 'border-red-500 focus:ring-red-200'
                  : 'border-gray-300 focus:ring-blue-200 focus:border-blue-500'
              }`}
              disabled={isLoading}
            />
            <Truck 
              size={20} 
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400" 
            />
          </div>
          {error && (
            <p className="mt-2 text-sm text-red-600">{error}</p>
          )}
          <p className="mt-2 text-xs text-gray-500">
            Found in your order confirmation email
          </p>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-4 px-6 rounded-xl text-white font-semibold transition-all transform hover:scale-[1.02] shadow-lg flex items-center justify-center space-x-3 ${
            isMagikPro
              ? 'bg-blue-600 hover:bg-blue-700'
              : 'bg-emerald-600 hover:bg-emerald-700'
          } disabled:opacity-50 disabled:cursor-not-allowed`}
          style={{ backgroundColor: theme.primary }}
        >
          {isLoading ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
              <span>Tracking...</span>
            </>
          ) : (
            <>
              <Search size={18} />
              <span>Track Order</span>
              <ArrowRight size={18} />
            </>
          )}
        </button>
      </form>

      {/* Help Section */}
      <div className="mt-8 pt-6 border-t border-gray-200">
        <h3 className="text-sm font-medium text-gray-900 mb-3">Need help?</h3>
        <p className="text-sm text-gray-600">
          If you don't have your order number, please{' '}
          <a href="/contact" className="text-blue-600 hover:underline">
            contact our support team
          </a>
          .
        </p>
      </div>
    </motion.div>
  );
}