'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, X, ShoppingBag, Home } from 'lucide-react';
import Link from 'next/link';

interface OrderSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: any;
  theme: any;
}

export default function OrderSuccessModal({
  isOpen,
  onClose,
  order,
  theme,
}: OrderSuccessModalProps) {
  if (!isOpen) return null;

  const isMagikPro = theme.name === 'magikpro';

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto">
        <div className="flex items-center justify-center min-h-screen px-4 py-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden"
          >
            {/* Success Header */}
            <div
              className="p-6 text-center"
              style={{
                background: `linear-gradient(135deg, ${theme.primary}10 0%, ${theme.secondary}10 100%)`,
              }}
            >
              <div className="flex justify-center mb-4">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle size={40} className="text-green-500" />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Order Placed Successfully!
              </h2>
              <p className="text-gray-600">
                Thank you for your purchase. Your order has been confirmed.
              </p>
            </div>

            {/* Order Details */}
            <div className="p-6 space-y-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-500">Order Number</span>
                  <span className="text-sm font-mono font-semibold">
                    {order.order?.orderNumber}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Total Amount</span>
                  <span className="text-lg font-bold" style={{ color: theme.primary }}>
                    ₹{order.order?.totalAmount}
                  </span>
                </div>
                <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-200">
                  <span className="text-sm text-gray-500">Payment Method</span>
                  <span className="text-sm capitalize">
                    {order.order?.paymentMethod === 'razorpay'
                      ? 'Online Payment'
                      : 'Cash on Delivery'}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <Link
                  href={`/orders/${order.order?.id}`}
                  className="flex items-center justify-center space-x-2 w-full py-3 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  onClick={onClose}
                >
                  <ShoppingBag size={18} />
                  <span>View Order Details</span>
                </Link>
                <Link
                  href="/"
                  className="flex items-center justify-center space-x-2 w-full py-3 px-4 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  onClick={onClose}
                >
                  <Home size={18} />
                  <span>Continue Shopping</span>
                </Link>
              </div>

              <p className="text-xs text-gray-400 text-center">
                A confirmation has been sent to your email.
              </p>
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute right-4 top-4 p-1 hover:bg-white/20 rounded-full"
            >
              <X size={20} className="text-gray-400" />
            </button>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}