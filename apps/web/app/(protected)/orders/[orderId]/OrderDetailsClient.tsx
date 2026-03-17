'use client';

import { useState } from 'react';
import { Order } from '../../../../types/orders';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Download, HelpCircle, MapPin, CreditCard, CheckCircle2, Clock } from 'lucide-react';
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

function SectionCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden ${className}`}>
      {children}
    </div>
  );
}

function SectionHeader({ children }: { children: React.ReactNode }) {
  return (
    <div className="px-5 py-4 border-b border-gray-100 bg-gray-50/60">
      <h3 className="text-sm font-semibold text-gray-900">{children}</h3>
    </div>
  );
}

export default function OrderDetailsClient({ order, theme, brand }: OrderDetailsClientProps) {
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
  const router = useRouter();
  const { cancelOrder } = useOrders();

  const isMagikPro = theme.name === 'magikpro';
  const accentColor = isMagikPro ? '#2563EB' : '#059669';
  const accentBg = isMagikPro ? 'bg-blue-600 hover:bg-blue-700' : 'bg-emerald-600 hover:bg-emerald-700';
  const accentText = isMagikPro ? 'text-blue-600' : 'text-emerald-600';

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

  const paymentIsPaid = order.paymentStatus === 'paid';

  return (
    <div className="min-h-screen bg-[#F7F8FA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* Back button */}
        <button
          onClick={() => router.back()}
          className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-700 transition-colors mb-7 group"
        >
          <ArrowLeft size={15} className="group-hover:-translate-x-0.5 transition-transform" />
          Back to Orders
        </button>

        {/* Page header */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
                Order #{order.orderNumber}
              </h1>
            </div>
            <p className="text-sm text-gray-400">
              Placed on{' '}
              {new Date(order.createdAt).toLocaleDateString('en-IN', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2 flex-wrap">
            {canCancel && (
              <button
                onClick={() => setIsCancelModalOpen(true)}
                className="px-4 py-2 text-sm font-semibold border border-red-200 text-red-600 rounded-xl hover:bg-red-50 transition-colors"
              >
                Cancel Order
              </button>
            )}
            <button
              onClick={handleDownloadInvoice}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white rounded-xl transition-colors ${accentBg}`}
            >
              <Download size={14} />
              Invoice
            </button>
          </div>
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Left — timeline + items */}
          <div className="lg:col-span-2 space-y-6">
            <SectionCard>
              <SectionHeader>Order Progress</SectionHeader>
              <div className="p-5">
                <OrderTimeline order={order} theme={theme} />
              </div>
            </SectionCard>

            <SectionCard>
              <SectionHeader>Order Items</SectionHeader>
              <div className="p-5">
                <OrderItems items={order.items} />
              </div>
            </SectionCard>
          </div>

          {/* Right — summary sidebar */}
          <div className="space-y-6">

            {/* Payment summary */}
            <SectionCard>
              <SectionHeader>Payment Summary</SectionHeader>
              <div className="px-5 py-4 space-y-3">
                {[
                  { label: 'Subtotal', value: `₹${order.subtotal}` },
                  {
                    label: 'Shipping',
                    value: order.shippingCost === 0 ? 'Free' : `₹${order.shippingCost}`,
                  },
                  { label: 'Tax (18% GST)', value: `₹${order.tax}` },
                  ...(order.discount > 0
                    ? [{ label: 'Discount', value: `-₹${order.discount}`, green: true }]
                    : []),
                ].map(({ label, value, green }) => (
                  <div key={label} className="flex items-center justify-between">
                    <span className="text-xs text-gray-400 font-medium">{label}</span>
                    <span className={`text-sm font-semibold ${green ? 'text-green-600' : 'text-gray-700'}`}>
                      {value}
                    </span>
                  </div>
                ))}

                {/* Total */}
                <div className="pt-3 mt-1 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-widest text-gray-400">Total</span>
                  <span className="text-xl font-bold" style={{ color: accentColor }}>
                    ₹{order.totalAmount}
                  </span>
                </div>
              </div>

              {/* Payment method strip */}
              <div className="px-5 py-3.5 border-t border-gray-100 bg-gray-50/60 flex items-center justify-between">
                <div className="flex items-center gap-2 text-gray-500">
                  <CreditCard size={14} />
                  <span className="text-xs font-medium capitalize">
                    {order.paymentMethod === 'razorpay' ? 'Online Payment' : order.paymentMethod}
                  </span>
                </div>
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${paymentIsPaid
                    ? 'bg-green-50 text-green-700 ring-1 ring-green-100'
                    : 'bg-amber-50 text-amber-700 ring-1 ring-amber-100'
                    }`}
                >
                  {paymentIsPaid ? <CheckCircle2 size={9} /> : <Clock size={9} />}
                  {paymentIsPaid ? 'Paid' : 'Pending'}
                </span>
              </div>
            </SectionCard>

            {/* Delivery address */}
            <SectionCard>
              <SectionHeader>Delivery Address</SectionHeader>
              <div className="px-5 py-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-gray-50 rounded-xl border border-gray-100 flex-shrink-0">
                    <MapPin size={14} className="text-gray-400" />
                  </div>
                  <div className="text-sm space-y-0.5">
                    <p className="font-semibold text-gray-900">{order.customer.name}</p>
                    <p className="text-gray-400 text-xs">{order.customer.phone}</p>
                    <p className="text-gray-600 text-xs mt-1">{order.customer.address}</p>
                    {order.customer.city && (
                      <p className="text-gray-600 text-xs">
                        {order.customer.city}, {order.customer.state} — {order.customer.pincode}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </SectionCard>

            {/* Need help */}
            <div className="bg-white rounded-2xl border border-gray-100 px-5 py-4 flex items-start gap-3">
              <div className="p-2 bg-gray-50 rounded-xl border border-gray-100 flex-shrink-0">
                <HelpCircle size={14} className="text-gray-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900 mb-0.5">Need Help?</p>
                <p className="text-xs text-gray-400 mb-2 leading-relaxed">
                  Issues with your order? Our support team is here.
                </p>
                <Link
                  href="/contact"
                  className={`text-xs font-semibold ${accentText} hover:underline`}
                >
                  Contact Support →
                </Link>
              </div>
            </div>

          </div>
        </div>
      </div>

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