'use client';

import { CreditCard, Wallet, Landmark } from 'lucide-react';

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

  const methods = [
    {
      id: 'razorpay' as const,
      name: 'Online Payment',
      description: 'Pay via UPI, Card, NetBanking',
      icon: CreditCard,
      badge: 'Fast & Secure',
    },
    {
      id: 'cod' as const,
      name: 'Cash on Delivery',
      description: 'Pay when you receive your order',
      icon: Wallet,
      badge: 'Extra ₹40 fee',
    },
  ];

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Payment Method</h3>

      <div className="space-y-3">
        {methods.map((method) => {
          const Icon = method.icon;
          const isSelected = selectedMethod === method.id;

          return (
            <button
              key={method.id}
              onClick={() => onSelect(method.id)}
              className={`w-full p-4 rounded-xl border-2 transition-all ${
                isSelected
                  ? `border-${isMagikPro ? 'blue' : 'emerald'}-500 bg-${isMagikPro ? 'blue' : 'emerald'}-50`
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center space-x-4">
                <div
                  className={`p-2 rounded-lg ${
                    isSelected
                      ? isMagikPro
                        ? 'bg-blue-100'
                        : 'bg-emerald-100'
                      : 'bg-gray-100'
                  }`}
                >
                  <Icon
                    size={20}
                    className={
                      isSelected
                        ? isMagikPro
                          ? 'text-blue-600'
                          : 'text-emerald-600'
                        : 'text-gray-600'
                    }
                  />
                </div>
                <div className="flex-1 text-left">
                  <div className="flex items-center space-x-2">
                    <span className="font-medium text-gray-900">
                      {method.name}
                    </span>
                    <span className="text-xs bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full">
                      {method.badge}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500">{method.description}</p>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}