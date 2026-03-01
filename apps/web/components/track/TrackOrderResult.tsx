'use client';

import { motion } from 'framer-motion';
import { 
  Package, 
  Calendar, 
  Truck, 
  CheckCircle, 
  MapPin,
  Clock,
  XCircle 
} from 'lucide-react';
import TrackOrderTimeline from './TrackOrderTimeline';
import Link from 'next/link';

interface TrackOrderResultProps {
  data: any;
  theme: any;
  onBack: () => void;
}

export default function TrackOrderResult({ data, theme, onBack }: TrackOrderResultProps) {
  const isMagikPro = theme.name === 'magikpro';
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'processing': return 'bg-blue-100 text-blue-800';
      case 'shipped': return 'bg-purple-100 text-purple-800';
      case 'delivered': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock size={16} />;
      case 'processing': return <Package size={16} />;
      case 'shipped': return <Truck size={16} />;
      case 'delivered': return <CheckCircle size={16} />;
      case 'cancelled': return <XCircle size={16} />;
      default: return <Package size={16} />;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl shadow-xl overflow-hidden"
    >
      {/* Header */}
      <div 
        className="p-6 text-white"
        style={{ background: theme.primary }}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Track Your Order</h2>
          <Package size={32} className="opacity-80" />
        </div>
        <p className="text-lg opacity-90">Order #{data.orderNumber}</p>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Status Badge */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <span className="text-sm text-gray-500">Current Status:</span>
            <span className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(data.currentStatus)}`}>
              {getStatusIcon(data.currentStatus)}
              <span className="capitalize ml-1">{data.currentStatus}</span>
            </span>
          </div>
          {data.trackingNumber && (
            <div className="text-sm text-gray-500">
              Tracking #: <span className="font-mono font-medium">{data.trackingNumber}</span>
            </div>
          )}
        </div>

        {/* Order Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-50 rounded-xl p-4">
            <div className="flex items-center space-x-3 mb-2">
              <Calendar size={18} className="text-gray-400" />
              <span className="text-sm font-medium text-gray-700">Order Date</span>
            </div>
            <p className="text-lg font-semibold text-gray-900">
              {formatDate(data.statusHistory[0].date)}
            </p>
          </div>

          <div className="bg-gray-50 rounded-xl p-4">
            <div className="flex items-center space-x-3 mb-2">
              <Truck size={18} className="text-gray-400" />
              <span className="text-sm font-medium text-gray-700">Estimated Delivery</span>
            </div>
            <p className="text-lg font-semibold text-gray-900">
              {formatDate(data.estimatedDelivery)}
            </p>
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-4">Order Timeline</h3>
          <TrackOrderTimeline statusHistory={data.statusHistory} theme={theme} />
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-gray-200">
          <button
            onClick={onBack}
            className="flex-1 py-3 px-4 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Track Another Order
          </button>
          <Link
            href="/contact"
            className={`flex-1 py-3 px-4 rounded-lg text-white font-medium text-center transition-colors ${
              isMagikPro ? 'bg-blue-600 hover:bg-blue-700' : 'bg-emerald-600 hover:bg-emerald-700'
            }`}
          >
            Need Help?
          </Link>
        </div>
      </div>
    </motion.div>
  );
}