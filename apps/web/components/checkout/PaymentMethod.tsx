'use client';

import { CreditCard, Banknote, Check, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

interface PaymentMethodProps {
  selectedMethod: 'razorpay' | 'cod' | null;
  onSelect: (method: 'razorpay' | 'cod') => void;
  theme: any;
}

export default function PaymentMethod({
  selectedMethod,
  onSelect,
  theme,
}: PaymentMethodProps) {
  const isMagikPro = theme.name === 'magikpro';

  const primaryText = isMagikPro ? 'text-blue-600' : 'text-emerald-600';
  const selectedBorder = isMagikPro ? 'border-blue-500' : 'border-emerald-500';
  const selectedBg = isMagikPro ? 'bg-blue-50' : 'bg-emerald-50';
  const primaryButtonBg = isMagikPro ? 'bg-blue-600' : 'bg-emerald-600';

  const methods = [
    {
      id: 'razorpay' as const,
      name: 'Online Payment',
      description: 'UPI, Cards, NetBanking',
      icon: CreditCard,
      badge: 'Recommended',
      badgeColor: 'bg-green-100 text-green-700',
    },
    {
      id: 'cod' as const,
      name: 'Cash on Delivery',
      description: 'Pay cash upon delivery',
      icon: Banknote,
      badge: '₹40 Extra',
      badgeColor: 'bg-orange-100 text-orange-700',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold text-gray-900">Payment Method</h3>
        <p className="text-sm text-gray-500 mt-1">Select how you'd like to pay for your order</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {methods.map((method) => {
          const Icon = method.icon;
          const isSelected = selectedMethod === method.id;

          return (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              key={method.id}
              onClick={() => onSelect(method.id)}
              className={`
                relative w-full p-5 rounded-2xl border-2 text-left transition-all duration-300 flex flex-col h-full
                ${isSelected 
                  ? `${selectedBorder} ${selectedBg} shadow-md` 
                  : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-lg'
                }
              `}
            >
              <div className="flex justify-between items-start w-full mb-4">
                <div className={`
                  p-3 rounded-xl transition-colors
                  ${isSelected ? 'bg-white shadow-sm' : 'bg-gray-100'}
                `}>
                  <Icon 
                    size={24} 
                    className={isSelected ? primaryText : 'text-gray-600'} 
                    strokeWidth={1.5}
                  />
                </div>

                <div className={`
                  w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300
                  ${isSelected 
                    ? `${selectedBorder} ${primaryButtonBg}` 
                    : 'border-gray-300 bg-transparent'
                  }
                `}>
                  {isSelected && <Check size={14} className="text-white" strokeWidth={3} />}
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className={`font-bold text-lg ${isSelected ? 'text-gray-900' : 'text-gray-700'}`}>
                    {method.name}
                  </span>
                </div>
                <p className={`text-sm ${isSelected ? 'text-gray-600' : 'text-gray-500'}`}>
                  {method.description}
                </p>
              </div>

              {method.badge && (
                <div className={`
                  absolute top-5 right-12 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide
                  ${method.badgeColor}
                `}>
                  {method.badge}
                </div>
              )}
            </motion.button>
          );
        })}
      </div>
      
      <div className="flex items-center gap-2 text-xs text-gray-400 justify-center pt-2">
        <ShieldCheck size={14} />
        <span>Payments are secure and encrypted</span>
      </div>
    </div>
  );
}