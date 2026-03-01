'use client';

import { motion } from 'framer-motion';
import { CheckCircle, Circle, Clock, Package, Truck, Check, XCircle } from 'lucide-react';

interface TrackOrderTimelineProps {
  statusHistory: Array<{
    status: string;
    date: string | null;
    completed: boolean;
    description: string;
  }>;
  theme: any;
}

export default function TrackOrderTimeline({ statusHistory, theme }: TrackOrderTimelineProps) {
  const getStatusIcon = (status: string, completed: boolean) => {
    if (!completed) return <Circle size={20} className="text-gray-300" />;
    
    switch (status) {
      case 'pending':
        return <Clock size={20} className="text-yellow-500" />;
      case 'processing':
        return <Package size={20} className="text-blue-500" />;
      case 'shipped':
        return <Truck size={20} className="text-purple-500" />;
      case 'delivered':
        return <CheckCircle size={20} className="text-green-500" />;
      default:
        return <Check size={20} className="text-gray-500" />;
    }
  };

  const getStatusColor = (status: string, completed: boolean) => {
    if (!completed) return 'border-gray-200';
    
    switch (status) {
      case 'pending': return 'border-yellow-500';
      case 'processing': return 'border-blue-500';
      case 'shipped': return 'border-purple-500';
      case 'delivered': return 'border-green-500';
      default: return 'border-gray-500';
    }
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return null;
    return new Date(dateString).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="relative py-6">
      {/* Vertical Line */}
      <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200" />

      {/* Timeline Items */}
      <div className="space-y-8">
        {statusHistory.map((item, index) => (
          <motion.div
            key={item.status}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="relative flex items-start"
          >
            {/* Icon */}
            <div className={`relative z-10 w-8 h-8 rounded-full bg-white border-2 flex items-center justify-center ${getStatusColor(item.status, item.completed)}`}>
              {getStatusIcon(item.status, item.completed)}
            </div>

            {/* Content */}
            <div className="ml-4 flex-1 pb-8">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-gray-900 capitalize">
                  {item.status}
                </h3>
                {item.date && (
                  <span className="text-sm text-gray-500">{formatDate(item.date)}</span>
                )}
              </div>
              <p className="text-sm text-gray-600 mt-1">{item.description}</p>
              
              {/* Estimated Delivery for Shipped */}
              {item.status === 'shipped' && item.completed && statusHistory[3]?.completed === false && (
                <div className="mt-2 p-2 bg-purple-50 rounded-lg">
                  <p className="text-xs text-purple-600">Out for delivery</p>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}