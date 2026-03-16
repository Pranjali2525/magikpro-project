'use client';

import { motion } from 'framer-motion';
import {
  Clock, Package, Truck, CheckCircle2, XCircle, RotateCcw, ShoppingBag,
} from 'lucide-react';

interface OrderStatsProps {
  stats: {
    pending: number; processing: number; shipped: number;
    delivered: number; cancelled: number; returned: number; total: number;
  };
  selectedStatus: string;
  onStatusChange: (status: any) => void;
  theme: any;
}

const STAT_CARDS = [
  { key: 'all', label: 'All', icon: ShoppingBag, iconColor: 'text-gray-500', activeBg: 'bg-gray-100', activeText: 'text-gray-800', activeBorder: 'border-gray-300' },
  { key: 'pending', label: 'Pending', icon: Clock, iconColor: 'text-amber-500', activeBg: 'bg-amber-50', activeText: 'text-amber-800', activeBorder: 'border-amber-200' },
  { key: 'processing', label: 'Processing', icon: Package, iconColor: 'text-blue-500', activeBg: 'bg-blue-50', activeText: 'text-blue-800', activeBorder: 'border-blue-200' },
  { key: 'shipped', label: 'Shipped', icon: Truck, iconColor: 'text-violet-500', activeBg: 'bg-violet-50', activeText: 'text-violet-800', activeBorder: 'border-violet-200' },
  { key: 'delivered', label: 'Delivered', icon: CheckCircle2, iconColor: 'text-green-500', activeBg: 'bg-green-50', activeText: 'text-green-800', activeBorder: 'border-green-200' },
  { key: 'cancelled', label: 'Cancelled', icon: XCircle, iconColor: 'text-red-500', activeBg: 'bg-red-50', activeText: 'text-red-800', activeBorder: 'border-red-200' },
  { key: 'returned', label: 'Returned', icon: RotateCcw, iconColor: 'text-orange-500', activeBg: 'bg-orange-50', activeText: 'text-orange-800', activeBorder: 'border-orange-200' },
];

export default function OrderStats({ stats, selectedStatus, onStatusChange }: OrderStatsProps) {
  const getValue = (key: string) => key === 'all' ? stats.total : stats[key as keyof typeof stats] as number;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 mb-6">
      {STAT_CARDS.map((card, index) => {
        const Icon = card.icon;
        const isSelected = selectedStatus === card.key;
        const value = getValue(card.key);

        return (
          <motion.button
            key={card.key}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: index * 0.04 }}
            onClick={() => onStatusChange(card.key)}
            className={`relative flex flex-col items-start p-3.5 rounded-2xl border transition-all duration-150 text-left ${isSelected
                ? `${card.activeBg} ${card.activeBorder} border-2`
                : 'bg-white border-gray-100 hover:border-gray-200 hover:bg-gray-50'
              }`}
          >
            {/* Icon */}
            <div
              className={`w-8 h-8 rounded-xl flex items-center justify-center mb-2.5 ${isSelected ? 'bg-white/70' : 'bg-gray-50'
                }`}
            >
              <Icon size={15} className={isSelected ? card.iconColor : 'text-gray-400'} />
            </div>

            {/* Value */}
            <p className={`text-xl font-bold leading-none mb-1 ${isSelected ? card.activeText : 'text-gray-900'}`}>
              {value}
            </p>

            {/* Label */}
            <p className={`text-[10px] font-semibold uppercase tracking-wider ${isSelected ? card.activeText + ' opacity-70' : 'text-gray-400'}`}>
              {card.label}
            </p>

            {/* Active bottom bar */}
            {isSelected && (
              <motion.div
                layoutId="activeStatus"
                className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-current opacity-30"
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
            )}
          </motion.button>
        );
      })}
    </div>
  );
}