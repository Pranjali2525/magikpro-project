'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Tag, Check, X, AlertCircle, Loader2 } from 'lucide-react';
import { promoApi } from '../../lib/api/promos';

interface PromoCodeInputProps {
  brand: string;
  cartTotal: number;
  onApply: (discount: number, finalTotal: number, promoData: {
    code: string;
    discountType: string;
    discountValue: number;
  }) => void;  // ✅ Update to accept 3 arguments
  theme?: any;
}

export default function PromoCodeInput({ brand, cartTotal, onApply, theme }: PromoCodeInputProps) {
  const [code, setCode] = useState('');
  const [appliedCode, setAppliedCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [discountInfo, setDiscountInfo] = useState<any>(null);

  const handleApply = async () => {
    if (!code.trim()) {
      setError('Please enter a promo code');
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const response = await promoApi.validatePromo({
        code: code.trim(),
        cartTotal
      }, brand);

      if (response.success && response.data) {
        setAppliedCode(code.toUpperCase());
        setSuccess(response.message || 'Promo code applied!');
        setDiscountInfo(response.data);
        onApply(
    response.data.discountAmount, 
    response.data.finalTotal,
    {
      code: response.data.code,
      discountType: response.data.discountType,
      discountValue: response.data.discountValue
    }
  );
        setCode('');
        
        // Auto-hide success after 3 seconds
        setTimeout(() => setSuccess(null), 3000);
      } else {
        setError(response.message || 'Invalid promo code');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to apply promo code');
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = () => {
    setAppliedCode('');
    setDiscountInfo(null);
    onApply(0, cartTotal,{
    code: '',
    discountType: 'fixed',
    discountValue: 0
  });
  };

  return (
    <div className="space-y-3">
      {!appliedCode ? (
        <div className="flex space-x-2">
          <div className="relative flex-1">
            <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="Enter promo code"
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-500 text-sm"
              disabled={loading}
            />
          </div>
          <button
            onClick={handleApply}
            disabled={loading || !code.trim()}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
          >
            {loading ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                <span>Applying...</span>
              </>
            ) : (
              <span>Apply</span>
            )}
          </button>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-green-50 border border-green-200 rounded-lg p-3 flex items-center justify-between"
        >
          <div className="flex items-center space-x-2">
            <Check size={18} className="text-green-600" />
            <div>
              <span className="text-sm font-medium text-green-700">{appliedCode}</span>
              {discountInfo && (
                <p className="text-xs text-green-600">
                  {discountInfo.discountType === 'percentage' 
                    ? `${discountInfo.discountValue}% off` 
                    : `₹${discountInfo.discountValue} off`} - You save ₹{discountInfo.discountAmount}
                </p>
              )}
            </div>
          </div>
          <button
            onClick={handleRemove}
            className="p-1 hover:bg-green-200 rounded-full transition-colors"
          >
            <X size={16} className="text-green-700" />
          </button>
        </motion.div>
      )}

      <AnimatePresence>
        {error && (
          <motion.div
            key="error-message"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-start space-x-2"
          >
            <AlertCircle size={16} className="text-red-500 shrink-0 mt-0.5" />
            <span className="text-sm text-red-600">{error}</span>
          </motion.div>
        )}

        {success && (
          <motion.div
            key="success-message"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-green-50 border border-green-200 rounded-lg p-3 flex items-center space-x-2"
          >
            <Check size={16} className="text-green-500" />
            <span className="text-sm text-green-600">{success}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <p className="text-xs text-gray-400">
        Terms and conditions apply. Cannot be combined with other offers.
      </p>
    </div>
  );
}