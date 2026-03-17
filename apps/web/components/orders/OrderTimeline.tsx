'use client';

import { Order } from '../../types/orders';
import { CheckCircle2, Circle, Clock, XCircle } from 'lucide-react';
import { motion } from 'framer-motion';

interface OrderTimelineProps {
  order: Order;
  theme: any;
}

export default function OrderTimeline({ order, theme }: OrderTimelineProps) {
  const isMagikPro = theme.name === 'magikpro';
  const accentColor = isMagikPro ? '#2563EB' : '#059669';
  const accentBg = isMagikPro ? 'bg-blue-600' : 'bg-emerald-600';
  const accentRing = isMagikPro ? 'ring-blue-100' : 'ring-emerald-100';

  const isCancelled = order.orderStatus === 'cancelled';

  const steps = [
    {
      status: 'pending',
      label: 'Order Placed',
      description: 'Your order has been received',
      date: order.createdAt,
      completed: true,
    },
    {
      status: 'processing',
      label: 'Processing',
      description: 'Your order is being prepared',
      date: ['processing', 'shipped', 'delivered'].includes(order.orderStatus) ? order.updatedAt : null,
      completed: ['processing', 'shipped', 'delivered'].includes(order.orderStatus),
    },
    {
      status: 'shipped',
      label: 'Shipped',
      description: 'On the way to you',
      date: null,
      completed: ['shipped', 'delivered'].includes(order.orderStatus),
    },
    {
      status: 'delivered',
      label: 'Delivered',
      description: 'Package delivered successfully',
      date: null,
      completed: order.orderStatus === 'delivered',
    },
  ];

  const formatDate = (d: string | null) => {
    if (!d) return null;
    return new Date(d).toLocaleDateString('en-IN', {
      month: 'short', day: 'numeric',
      hour: '2-digit', minute: '2-digit',
    });
  };

  // Find the current active step index
  const activeIndex = steps.findIndex((s) => !s.completed);

  if (isCancelled) {
    return (
      <div className="flex items-start gap-3 p-4 bg-red-50 rounded-2xl border border-red-100">
        <div className="w-9 h-9 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
          <XCircle size={18} className="text-red-500" />
        </div>
        <div>
          <p className="text-sm font-bold text-red-700">Order Cancelled</p>
          <p className="text-xs text-red-500 mt-0.5">
            {order.paymentStatus === 'refunded'
              ? 'Refund has been initiated to your original payment method.'
              : 'If payment was made, refund will be processed within 5–7 business days.'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-0">
      {steps.map((step, index) => {
        const isActive = index === activeIndex;
        const isCompleted = step.completed;
        const isLast = index === steps.length - 1;

        return (
          <motion.div
            key={step.status}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.08 }}
            className="flex items-start gap-4 relative"
          >
            {/* Left column: icon + connector line */}
            <div className="flex flex-col items-center flex-shrink-0">
              {/* Step icon */}
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center z-10 ring-4 ring-white ${isCompleted
                    ? `${accentBg} text-white`
                    : isActive
                      ? 'bg-amber-50 ring-amber-100'
                      : 'bg-gray-50'
                  }`}
              >
                {isCompleted ? (
                  <CheckCircle2 size={15} className="text-white" />
                ) : isActive ? (
                  <Clock size={15} className="text-amber-500 animate-pulse" />
                ) : (
                  <Circle size={15} className="text-gray-300" />
                )}
              </div>

              {/* Connector line */}
              {!isLast && (
                <div
                  className={`w-0.5 h-10 mt-1 rounded-full ${isCompleted ? accentBg : 'bg-gray-100'
                    }`}
                />
              )}
            </div>

            {/* Right column: text */}
            <div className={`pb-8 flex-1 ${isLast ? 'pb-0' : ''}`}>
              <div className="flex items-start justify-between gap-2 mt-1">
                <div>
                  <p className={`text-sm font-semibold leading-tight ${isCompleted ? 'text-gray-900' : isActive ? 'text-amber-700' : 'text-gray-300'
                    }`}>
                    {step.label}
                  </p>
                  <p className={`text-xs mt-0.5 ${isCompleted ? 'text-gray-400' : isActive ? 'text-amber-500' : 'text-gray-200'
                    }`}>
                    {step.description}
                  </p>

                  {/* Tracking number */}
                  {step.status === 'shipped' && isCompleted && order.trackingNumber && (
                    <div className="mt-2 inline-flex items-center gap-1.5 bg-gray-50 border border-gray-100 rounded-lg px-3 py-1.5">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Tracking</span>
                      <span className="text-xs font-semibold text-gray-700">{order.trackingNumber}</span>
                    </div>
                  )}
                </div>

                {step.date && (
                  <span className="text-[10px] text-gray-400 font-medium whitespace-nowrap flex-shrink-0 mt-0.5">
                    {formatDate(step.date)}
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}