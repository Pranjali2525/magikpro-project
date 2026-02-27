'use client';

import { Order } from '../../types/orders';
import { CheckCircle, Circle, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

interface OrderTimelineProps {
  order: Order;
  theme: any;
}

export default function OrderTimeline({ order, theme }: OrderTimelineProps) {
  const isMagikPro = theme.name === 'magikpro';

  const steps = [
    {
      status: 'pending',
      label: 'Order Placed',
      description: 'Your order has been placed successfully',
      date: order.createdAt,
      completed: true,
    },
    {
      status: 'processing',
      label: 'Processing',
      description: 'Your order is being processed',
      date: order.updatedAt,
      completed: ['processing', 'shipped', 'delivered'].includes(order.orderStatus),
    },
    {
      status: 'shipped',
      label: 'Shipped',
      description: 'Your order has been shipped',
      date: null,
      completed: ['shipped', 'delivered'].includes(order.orderStatus),
    },
    {
      status: 'delivered',
      label: 'Delivered',
      description: 'Your order has been delivered',
      date: null,
      completed: order.orderStatus === 'delivered',
    },
  ];

  const getStepIcon = (step: typeof steps[0], index: number) => {
    if (step.completed) {
      return <CheckCircle size={20} className="text-green-500" />;
    }
    if (index === steps.findIndex(s => !s.completed)) {
      return <Clock size={20} className="text-yellow-500 animate-pulse" />;
    }
    return <Circle size={20} className="text-gray-300" />;
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold mb-6">Order Timeline</h3>
      
      <div className="relative">
        {/* Vertical Line */}
        <div className="absolute left-2.5 top-2 bottom-2 w-0.5 bg-gray-200" />

        {/* Steps */}
        <div className="space-y-6">
          {steps.map((step, index) => (
            <motion.div
              key={step.status}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative flex items-start space-x-4"
            >
              {/* Icon */}
              <div className={`relative z-10 w-6 h-6 rounded-full flex items-center justify-center bg-white ${
                step.completed ? 'text-green-500' : ''
              }`}>
                {getStepIcon(step, index)}
              </div>

              {/* Content */}
              <div className="flex-1 pb-6">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold text-gray-900">{step.label}</h4>
                  {step.date && (
                    <span className="text-sm text-gray-500">{formatDate(step.date)}</span>
                  )}
                </div>
                <p className="text-sm text-gray-600 mt-1">{step.description}</p>

                {/* Estimated Delivery for Shipped */}
                {step.status === 'shipped' && step.completed && order.trackingNumber && (
                  <div className="mt-2 p-2 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-500">Tracking Number</p>
                    <p className="text-sm font-medium text-gray-700">{order.trackingNumber}</p>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Cancelled Order Message */}
      {order.orderStatus === 'cancelled' && (
        <div className="mt-6 p-4 bg-red-50 rounded-lg border border-red-200">
          <p className="text-red-600 font-medium">This order has been cancelled</p>
          {order.paymentStatus === 'refunded' && (
            <p className="text-sm text-red-500 mt-1">Refund has been initiated</p>
          )}
        </div>
      )}
    </div>
  );
}