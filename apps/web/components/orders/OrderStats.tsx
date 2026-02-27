'use client';

import { motion } from 'framer-motion';
import { 
  Clock, 
  Package, 
  Truck, 
  CheckCircle, 
  XCircle, 
  RotateCcw,
  ShoppingBag 
} from 'lucide-react';

interface OrderStatsProps {
  stats: {
    pending: number;
    processing: number;
    shipped: number;
    delivered: number;
    cancelled: number;
    returned: number;
    total: number;
  };
  selectedStatus: string;
  onStatusChange: (status: any) => void;
  theme: any;
}

export default function OrderStats({ stats, selectedStatus, onStatusChange, theme }: OrderStatsProps) {
  const statCards = [
    { 
      key: 'all', 
      label: 'All Orders', 
      value: stats.total, 
      icon: ShoppingBag,
      color: 'gray'
    },
    { 
      key: 'pending', 
      label: 'Pending', 
      value: stats.pending, 
      icon: Clock,
      color: 'yellow'
    },
    { 
      key: 'processing', 
      label: 'Processing', 
      value: stats.processing, 
      icon: Package,
      color: 'blue'
    },
    { 
      key: 'shipped', 
      label: 'Shipped', 
      value: stats.shipped, 
      icon: Truck,
      color: 'purple'
    },
    { 
      key: 'delivered', 
      label: 'Delivered', 
      value: stats.delivered, 
      icon: CheckCircle,
      color: 'green'
    },
    { 
      key: 'cancelled', 
      label: 'Cancelled', 
      value: stats.cancelled, 
      icon: XCircle,
      color: 'red'
    },
    { 
      key: 'returned', 
      label: 'Returned', 
      value: stats.returned, 
      icon: RotateCcw,
      color: 'orange'
    },
  ];

  const isMagikPro = theme.name === 'magikpro';

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4 mb-8">
      {statCards.map((stat, index) => {
        const Icon = stat.icon;
        const isSelected = selectedStatus === stat.key;
        
        return (
          <motion.button
            key={stat.key}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            onClick={() => onStatusChange(stat.key)}
            className={`relative p-4 rounded-xl transition-all transform hover:scale-105 ${
              isSelected
                ? `bg-${stat.color}-50 border-2 border-${stat.color}-500 shadow-lg`
                : 'bg-white border border-gray-200 hover:shadow-md'
            }`}
          >
            {/* Icon */}
            <div className={`w-10 h-10 rounded-lg mb-2 flex items-center justify-center ${
              isSelected ? `bg-${stat.color}-100` : 'bg-gray-100'
            }`}>
              <Icon 
                size={20} 
                className={isSelected ? `text-${stat.color}-600` : 'text-gray-600'} 
              />
            </div>

            {/* Value */}
            <div className="text-2xl font-bold text-gray-900">{stat.value}</div>

            {/* Label */}
            <div className="text-xs text-gray-500">{stat.label}</div>

            {/* Selected Indicator */}
            {isSelected && (
              <motion.div
                layoutId="activeStatus"
                className={`absolute bottom-0 left-0 right-0 h-1 bg-${stat.color}-500 rounded-b-xl`}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
            )}
          </motion.button>
        );
      })}
    </div>
  );
}