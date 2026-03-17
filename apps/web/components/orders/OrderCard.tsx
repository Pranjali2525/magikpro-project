'use client';

import { Order } from '../../types/orders';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import {
  Package, Calendar, ChevronRight,
  Clock, CheckCircle2, Truck, XCircle, RotateCcw, CreditCard,
} from 'lucide-react';

interface OrderCardProps {
  order: Order;
  index: number;
  theme: any;
}

const STATUS_CONFIG: Record<string, { icon: any; bg: string; text: string; ring: string }> = {
  pending: { icon: Clock, bg: 'bg-amber-50', text: 'text-amber-700', ring: 'ring-amber-100' },
  processing: { icon: Package, bg: 'bg-blue-50', text: 'text-blue-700', ring: 'ring-blue-100' },
  shipped: { icon: Truck, bg: 'bg-violet-50', text: 'text-violet-700', ring: 'ring-violet-100' },
  delivered: { icon: CheckCircle2, bg: 'bg-green-50', text: 'text-green-700', ring: 'ring-green-100' },
  cancelled: { icon: XCircle, bg: 'bg-red-50', text: 'text-red-700', ring: 'ring-red-100' },
  returned: { icon: RotateCcw, bg: 'bg-orange-50', text: 'text-orange-700', ring: 'ring-orange-100' },
};

export default function OrderCard({ order, index, theme }: OrderCardProps) {
  const router = useRouter();
  const isMagikPro = theme.name === 'magikpro';
  const accentColor = isMagikPro ? '#2563EB' : '#059669';

  const cfg = STATUS_CONFIG[order.orderStatus] || STATUS_CONFIG.pending;
  const StatusIcon = cfg?.icon;

  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' });

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.06 }}
    >
      <div
        onClick={() => router.push(`/orders/${order.id}`)}
        className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-gray-200 transition-all duration-200 overflow-hidden cursor-pointer group"
      >
        {/* Card header strip */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-100 bg-gray-50/60">
          <div className="flex items-center gap-3">
            <p className="text-sm font-bold text-gray-900 tracking-tight">
              #{order.orderNumber}
            </p>
            {/* Status badge */}
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ring-1 ${cfg?.bg} ${cfg?.text} ${cfg?.ring}`}
            >
              <StatusIcon size={10} />
              <span className="capitalize">{order.orderStatus}</span>
            </span>
          </div>
          <ChevronRight
            size={15}
            className="text-gray-300 group-hover:text-gray-500 group-hover:translate-x-0.5 transition-all"
          />
        </div>

        {/* Card body */}
        <div className="px-5 py-4">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">

            {/* Left — date + items preview */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-3">
                <Calendar size={11} />
                <span>{formatDate(order.createdAt)}</span>
              </div>

              {/* Items chips */}
              <div className="flex flex-wrap gap-2">
                {order.items.slice(0, 3).map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 bg-gray-50 border border-gray-100 rounded-xl px-3 py-1.5"
                  >
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-6 h-6 rounded-lg object-cover flex-shrink-0"
                      />
                    ) : (
                      <div className="w-6 h-6 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Package size={12} className="text-gray-400" />
                      </div>
                    )}
                    <span className="text-xs text-gray-600 font-medium whitespace-nowrap">
                      {item.name}
                      <span className="text-gray-400 font-normal"> ×{item.quantity}</span>
                    </span>
                  </div>
                ))}
                {order.items.length > 3 && (
                  <div className="flex items-center px-3 py-1.5 bg-gray-50 border border-gray-100 rounded-xl text-xs text-gray-400 font-medium">
                    +{order.items.length - 3} more
                  </div>
                )}
              </div>
            </div>

            {/* Right — amount + payment */}
            <div className="flex-shrink-0 text-right">
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-0.5">
                Total
              </p>
              <p className="text-2xl font-bold" style={{ color: accentColor }}>
                ₹{order.totalAmount}
              </p>
              <div className="flex items-center justify-end gap-1.5 mt-1.5">
                <CreditCard size={11} className="text-gray-300" />
                <span className="text-xs text-gray-400 capitalize">
                  {order.paymentMethod === 'razorpay' ? 'Online' : order.paymentMethod}
                </span>
                <span
                  className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${order.paymentStatus === 'paid'
                    ? 'bg-green-50 text-green-600'
                    : 'bg-amber-50 text-amber-600'
                    }`}
                >
                  {order.paymentStatus === 'paid' ? 'Paid' : 'Pending'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}