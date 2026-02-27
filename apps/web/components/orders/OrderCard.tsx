'use client';

import { Order } from '../../types/orders';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { 
  Package, 
  Calendar, 
  ChevronRight,
  Clock,
  CheckCircle,
  Truck,
  XCircle,
  RotateCcw
} from 'lucide-react';

interface OrderCardProps {
  order: Order;
  index: number;
  theme: any;
}

export default function OrderCard({ order, index, theme }: OrderCardProps) {
  const isMagikPro = theme.name === 'magikpro';

  const router = useRouter();

  const handleCardClick = (e: React.MouseEvent) => {
  e.preventDefault();
  router.push(`/orders/${order.id}`);
};

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock size={16} className="text-yellow-500" />;
      case 'processing': return <Package size={16} className="text-blue-500" />;
      case 'shipped': return <Truck size={16} className="text-purple-500" />;
      case 'delivered': return <CheckCircle size={16} className="text-green-500" />;
      case 'cancelled': return <XCircle size={16} className="text-red-500" />;
      case 'returned': return <RotateCcw size={16} className="text-orange-500" />;
      default: return <Package size={16} className="text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'processing': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'shipped': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'delivered': return 'bg-green-100 text-green-700 border-green-200';
      case 'cancelled': return 'bg-red-100 text-red-700 border-red-200';
      case 'returned': return 'bg-orange-100 text-orange-700 border-orange-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="group"
    >
      <div onClick={handleCardClick}>
        <div className="bg-white rounded-xl shadow-sm hover:shadow-xl border border-gray-200 overflow-hidden transition-all duration-300 cursor-pointer">
          {/* Header */}
          <div className="p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
              {/* Order Number & Date */}
              <div>
                <div className="flex items-center space-x-3">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Order #{order.orderNumber}
                  </h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(order.orderStatus)}`}>
                    <span className="flex items-center space-x-1">
                      {getStatusIcon(order.orderStatus)}
                      <span className="capitalize">{order.orderStatus}</span>
                    </span>
                  </span>
                </div>
                <div className="flex items-center space-x-2 mt-2 text-sm text-gray-500">
                  <Calendar size={14} />
                  <span>{formatDate(order.createdAt)}</span>
                </div>
              </div>

              {/* Total Amount */}
              <div className="text-right">
                <p className="text-sm text-gray-500">Total Amount</p>
                <p className="text-2xl font-bold" style={{ color: theme.primary }}>
                  ₹{order.totalAmount}
                </p>
              </div>
            </div>

            {/* Items Preview */}
            <div className="flex items-center space-x-4 overflow-x-auto pb-2">
              {order.items.slice(0, 3).map((item, idx) => (
                <div key={idx} className="flex items-center space-x-2 bg-gray-50 rounded-lg px-3 py-2">
                  {item.image ? (
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-8 h-8 rounded object-cover"
                    />
                  ) : (
                    <div className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center">
                      <Package size={16} className="text-gray-400" />
                    </div>
                  )}
                  <span className="text-sm text-gray-700 whitespace-nowrap">
                    {item.name} × {item.quantity}
                  </span>
                </div>
              ))}
              {order.items.length > 3 && (
                <div className="text-sm text-gray-500">
                  +{order.items.length - 3} more
                </div>
              )}
            </div>

            {/* Payment Method */}
            <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-500">Payment:</span>
                <span className="text-sm font-medium text-gray-700 capitalize">
                  {order.paymentMethod === 'razorpay' ? 'Online' : order.paymentMethod}
                </span>
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  order.paymentStatus === 'paid' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'
                }`}>
                  {order.paymentStatus}
                </span>
              </div>
              <ChevronRight size={18} className="text-gray-400 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}