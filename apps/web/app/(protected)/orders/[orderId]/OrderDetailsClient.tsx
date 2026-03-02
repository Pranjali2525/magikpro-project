'use client';

import { useState } from 'react';
import { Order } from '../../../../types/orders';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Download, HelpCircle } from 'lucide-react';
import OrderTimeline from '../../../../components/orders/OrderTimeline';
import OrderItems from '../../../../components/orders/OrderItems';
import CancelOrderModal from '../../../../components/orders/CancelOrderModal';
import { useOrders } from '../../../../lib/hooks/useOrders';
import { ordersApi } from '../../../../lib/api/orders';

interface OrderDetailsClientProps {
  order: Order;
  theme: any;
  brand: string;
}

export default function OrderDetailsClient({ order, theme, brand }: OrderDetailsClientProps) {
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
  const router = useRouter();
  const { cancelOrder } = useOrders();

  const handleCancelOrder = async () => {
    const result = await cancelOrder(order.id);
    if (result.success) {
      setIsCancelModalOpen(false);
      router.refresh();
    }
  };

  const handleDownloadInvoice = async () => {
  try {
    await ordersApi.downloadInvoice(order.id, brand);
  } catch (error) {
    console.error('Invoice download failed:', error);
  }
};

  const canCancel = ['pending', 'processing'].includes(order.orderStatus);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors mb-6 group"
        >
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          <span>Back to Orders</span>
        </button>

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Order #{order.orderNumber}
            </h1>
            <p className="text-gray-500 mt-1">
              Placed on {new Date(order.createdAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-3">
            {canCancel && (
              <button
                onClick={() => setIsCancelModalOpen(true)}
                className="px-4 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors text-sm font-medium"
              >
                Cancel Order
              </button>
            )}
            <button
              onClick={handleDownloadInvoice}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium flex items-center space-x-2"
            >
              <Download size={16} />
              <span>Invoice</span>
            </button>
            <button
              className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <HelpCircle size={18} className="text-gray-600" />
            </button>
          </div>
        </div>

        {/* Order Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Timeline & Items */}
          <div className="lg:col-span-2 space-y-6">
            <OrderTimeline order={order} theme={theme} />
            <OrderItems items={order.items} />
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-1 space-y-6">
            {/* Payment Summary */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold mb-4">Payment Summary</h3>
              
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium">₹{order.subtotal}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-medium">
                    {order.shippingCost === 0 ? 'Free' : `₹${order.shippingCost}`}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Tax (18% GST)</span>
                  <span className="font-medium">₹{order.tax}</span>
                </div>
                {order.discount > 0 && (
                  <div className="flex justify-between text-sm text-green-600">
                    <span>Discount</span>
                    <span>-₹{order.discount}</span>
                  </div>
                )}
                <div className="border-t border-gray-200 pt-3 mt-3">
                  <div className="flex justify-between">
                    <span className="font-semibold">Total</span>
                    <span className="text-xl font-bold" style={{ color: theme.primary }}>
                      ₹{order.totalAmount}
                    </span>
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="mt-4 pt-4 border-t border-gray-200">
                <p className="text-sm text-gray-500">Payment Method</p>
                <p className="font-medium capitalize mt-1">
                  {order.paymentMethod === 'razorpay' ? 'Online Payment' : order.paymentMethod}
                </p>
                <p className={`text-xs mt-1 ${
                  order.paymentStatus === 'paid' ? 'text-green-600' : 'text-yellow-600'
                }`}>
                  {order.paymentStatus === 'paid' ? 'Paid' : 'Payment Pending'}
                </p>
              </div>
            </div>

            {/* Delivery Address */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold mb-4">Delivery Address</h3>
              <div className="space-y-2">
                <p className="font-medium text-gray-900">{order.customer.name}</p>
                <p className="text-sm text-gray-600">{order.customer.phone}</p>
                <p className="text-sm text-gray-600">{order.customer.address}</p>
                {order.customer.city && (
                  <p className="text-sm text-gray-600">
                    {order.customer.city}, {order.customer.state} - {order.customer.pincode}
                  </p>
                )}
              </div>
            </div>

            {/* Need Help */}
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
              <h3 className="font-semibold text-gray-900 mb-2">Need Help?</h3>
              <p className="text-sm text-gray-600 mb-4">
                Having issues with your order? Contact our support team.
              </p>
              <Link
                href="/contact"
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                Contact Support →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Cancel Order Modal */}
      <CancelOrderModal
        isOpen={isCancelModalOpen}
        onClose={() => setIsCancelModalOpen(false)}
        onConfirm={handleCancelOrder}
        orderNumber={order.orderNumber}
        theme={theme}
      />
    </div>
  );
}