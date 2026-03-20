'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, ShoppingBag, ArrowRight, Copy, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';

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
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) setCopied(false);
  }, [isOpen]);

  if (!isOpen) return null;

  const isMagikPro = theme.name === 'magikpro';
  
  // Colors based on brand
  const primaryColor = isMagikPro ? 'text-blue-600' : 'text-emerald-600';
  const primaryBg = isMagikPro ? 'bg-blue-600' : 'bg-emerald-600';
  const primaryLightBg = isMagikPro ? 'bg-blue-50' : 'bg-emerald-50';
  const buttonHover = isMagikPro ? 'hover:bg-blue-700' : 'hover:bg-emerald-700';

  const orderData = order?.order || {};

  const handleCopyOrderNumber = () => {
    if (orderData.orderNumber) {
      navigator.clipboard.writeText(orderData.orderNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto font-sans">
        <div className="flex items-center justify-center min-h-screen px-4 py-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}
            className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden"
          >
            {/* Decorative Background Pattern */}
            <div className={`absolute top-0 left-0 right-0 h-32 ${primaryLightBg}`} />
            <div className="absolute top-0 left-0 w-full h-32 overflow-hidden opacity-10 pointer-events-none">
                <motion.div 
                  animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  className="absolute -top-10 -left-10 w-40 h-40 bg-current rounded-full mix-blend-multiply filter blur-2xl opacity-50" 
                />
                <motion.div 
                  animate={{ scale: [1, 1.1, 1], x: [0, 20, 0] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-0 -right-4 w-40 h-40 bg-purple-300 rounded-full mix-blend-multiply filter blur-2xl opacity-50" 
                />
            </div>

            <div className="relative pt-8 px-6 pb-6 text-center">
               {/* Animated Icon */}
               <div className="flex justify-center mb-6 relative">
                 <motion.div 
                   initial={{ scale: 0 }}
                   animate={{ scale: 1 }}
                   transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
                   className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-lg relative z-10"
                 >
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.4, duration: 0.3 }}
                      className={`w-20 h-20 rounded-full ${primaryLightBg} flex items-center justify-center`}
                    >
                        <Check className={`w-10 h-10 ${primaryColor}`} strokeWidth={3} />
                    </motion.div>
                 </motion.div>
                 
                 {/* Ripple Effect */}
                 <motion.div
                    initial={{ scale: 0.8, opacity: 0.5 }}
                    animate={{ scale: 1.5, opacity: 0 }}
                    transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1 }}
                    className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full ${primaryBg} opacity-20 -z-10`}
                 />
               </div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <h2 className="text-2xl font-bold text-slate-900 mb-2">
                    Order Confirmed!
                </h2>
                <p className="text-slate-500 mb-8 max-w-70 mx-auto">
                    Thanks for your purchase. We've sent a confirmation email to your inbox.
                </p>
              </motion.div>

              {/* Receipt Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-slate-50 rounded-2xl border border-slate-100 p-5 mb-8 text-left relative overflow-hidden"
              >
                {/* Receipt header line */}
                <div className={`absolute top-0 left-0 w-full h-1 ${primaryBg}`} />

                <div className="flex justify-between items-start mb-4">
                    <div>
                        <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Order Number</p>
                        <div className="flex items-center gap-2 mt-1">
                            <span className="font-mono font-bold text-slate-800 text-lg">#{orderData.orderNumber}</span>
                            <button 
                                onClick={handleCopyOrderNumber}
                                className="text-slate-400 hover:text-slate-600 transition-colors p-1"
                                title="Copy Order Number"
                            >
                                {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
                            </button>
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Total</p>
                         <span className={`font-bold text-lg ${primaryColor}`}>
                            {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(orderData.totalAmount || 0)}
                        </span>
                    </div>
                </div>

                <div className="pt-4 border-t border-slate-200 border-dashed flex justify-between items-center text-sm">
                    <span className="text-slate-500">Payment Method</span>
                    <span className="font-medium text-slate-800 flex items-center gap-1.5">
                        {orderData.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Online Payment'}
                        {orderData.paymentMethod === 'cod' ? (
                             <ShoppingBag size={14} className="text-slate-400" />
                        ) : (
                             <CheckCircle size={14} className="text-green-500" />
                        )}
                    </span>
                </div>
              </motion.div>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="space-y-3"
              >
                <Link
                  href={`/orders/${orderData.id}`}
                  className={`flex items-center justify-center gap-2 w-full py-3.5 px-4 ${primaryBg} text-white font-bold rounded-xl shadow-lg shadow-blue-500/20 ${buttonHover} transition-all transform hover:-translate-y-0.5 active:translate-y-0`}
                  onClick={onClose}
                >
                  View Order Details
                  <ArrowRight size={18} />
                </Link>
                
                <Link
                  href="/products"
                  className="flex items-center justify-center gap-2 w-full py-3.5 px-4 bg-white border-2 border-slate-100 text-slate-700 font-bold rounded-xl hover:border-slate-300 hover:bg-slate-50 transition-all"
                  onClick={onClose}
                >
                  <ShoppingBag size={18} />
                  Continue Shopping
                </Link>
              </motion.div>
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute right-4 top-4 p-2 bg-white/50 hover:bg-white rounded-full text-slate-400 hover:text-slate-600 transition-colors backdrop-blur-sm z-20"
            >
              <X size={20} />
            </button>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}