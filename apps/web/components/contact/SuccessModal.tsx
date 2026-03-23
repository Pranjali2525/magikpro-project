// components/contact/SuccessModal.tsx
'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Leaf, X, Sparkles } from 'lucide-react';

interface SuccessModalProps {
  isOpen: boolean;
  message: string;
  onClose: () => void;
  theme: any;
}

export default function SuccessModal({ isOpen, message, onClose, theme }: SuccessModalProps) {
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        onClose();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/40 backdrop-blur-sm"
          onClick={onClose}
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative bg-white rounded-2xl shadow-xl max-w-md w-full p-8 overflow-hidden"
        >
          {/* Natural decoration */}
          <div className="absolute top-0 right-0 opacity-5">
            <Leaf size={120} className="text-green-800" />
          </div>
          <div className="absolute bottom-0 left-0 opacity-5 rotate-45">
            <Leaf size={80} className="text-green-800" />
          </div>

          <div className="text-center relative z-10">
            <div className="flex justify-center mb-4">
              <div className="relative">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-10 h-10 text-green-600" />
                </div>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute -top-2 -right-2"
                >
                  <Sparkles size={24} className="text-green-500" />
                </motion.div>
              </div>
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mb-2">Thank You! 🌿</h3>
            <p className="text-gray-600 mb-6">{message}</p>

            <button
              onClick={onClose}
              className="px-6 py-3 bg-gradient-to-r from-green-600 to-green-500 text-white rounded-xl font-medium hover:from-green-700 hover:to-green-600 transition-all transform hover:scale-105"
            >
              Close
            </button>

            <p className="text-xs text-gray-400 mt-4">
              We'll get back to you within 2-4 hours with natural goodness!
            </p>
          </div>

          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X size={18} className="text-gray-400" />
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}