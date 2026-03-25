// components/dashboard/RecentOrders.tsx
"use client";

import { RecentOrder } from "@/types/dashboard.types";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Order } from "@/types/order.types";
import { orderService } from "@/services/order.service";
import OrderViewModal from "../orders/OrderViewModal";
import { 
  Clock, 
  CreditCard, 
  Package,  
  ShoppingBag,
  ArrowUpRight,
  Copy,
  CheckCircle2,
  Truck,
  Loader2,
  AlertCircle,
  ChevronRight
} from "lucide-react";

interface RecentOrdersProps {
  orders: RecentOrder[];
}

export default function RecentOrders({ orders }: RecentOrdersProps) {
  const router = useRouter();
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [optimisticOrders, setOptimisticOrders] = useState<RecentOrder[]>(orders);

  useEffect(() => {
    setOptimisticOrders(orders);
  }, [orders]);

  const getStatusStyles = (status: string) => {
    switch (status) {
      case "pending": return "bg-amber-50 text-amber-700 border-amber-200";
      case "processing": return "bg-blue-50 text-blue-700 border-blue-200";
      case "shipped": return "bg-purple-50 text-purple-700 border-purple-200";
      case "delivered": return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "cancelled": return "bg-rose-50 text-rose-700 border-rose-200";
      default: return "bg-gray-50 text-gray-700 border-gray-200";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending": return Clock;
      case "processing": return Loader2;
      case "shipped": return Truck;
      case "delivered": return CheckCircle2;
      case "cancelled": return AlertCircle;
      default: return Package;
    }
  };

  const getPaymentStyles = (status: string) => {
    switch (status) {
      case "paid": return "text-emerald-700 bg-emerald-50 border-emerald-100";
      case "pending": return "text-amber-700 bg-amber-50 border-amber-100";
      case "failed": return "text-rose-700 bg-rose-50 border-rose-100";
      default: return "text-gray-700 bg-gray-50 border-gray-100";
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
  };

  const handleCopy = (e: React.MouseEvent, id: string, text: string) => {
    e.stopPropagation();
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleOrderClick = async (order: RecentOrder) => {
    setIsViewModalOpen(true);
    setSelectedOrder(null); // Trigger loading state in modal

    try {
      const response = await orderService.getOrder(order._id);
      if (response.success && response.order) {
        setSelectedOrder(response.order);
      } else if (response.order) {
        setSelectedOrder(response.order);
      } else {
        throw new Error(response.message || "Order not found");
      }
    } catch (error) {
      console.error("Failed to fetch order details:", error);
      setIsViewModalOpen(false); // Close modal on error
    }
  };

  const handleStatusUpdate = async (id: string, data: any): Promise<boolean> => {
    // Optimistically update the list state immediately
    setOptimisticOrders(prev => prev.map(order => 
      order._id === id ? { ...order, ...data } : order
    ));

    try {
      const response = await orderService.updateOrder(id, data);
      if (response.success) {
        if (selectedOrder?._id === id) {
          // Optimistically update the modal's state
          setSelectedOrder(prev => {
            if (!prev) return null;
            return { ...prev, ...data };
          });
        }
        // Refresh server-side props for the page to get the latest order list
        router.refresh();
        return true;
      }
      return false;
    } catch (error) {
      console.error("Failed to update order:", error);
      return false;
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-blue-50 rounded-xl text-blue-600">
            <ShoppingBag size={20} strokeWidth={2.5} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900">Recent Orders</h2>
            <p className="text-xs text-gray-500 font-medium mt-0.5">Latest transactions from your store</p>
          </div>
        </div>
        <button 
          onClick={() => router.push('/orders')}
          className="group flex items-center gap-1.5 text-sm text-gray-500 hover:text-blue-600 font-semibold transition-all px-3 py-1.5 rounded-lg hover:bg-blue-50"
        >
          View All
          <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </button>
      </div>

      <div className="flex-1 space-y-3">
        {optimisticOrders.map((order, index) => (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            key={order._id}
            onClick={() => handleOrderClick(order)}
            className="group relative flex items-center justify-between p-4 bg-white border border-gray-100 rounded-2xl hover:border-blue-200 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300 cursor-pointer"
          >
            {/* Left Section: Brand & Identifiers */}
            <div className="flex items-center gap-4">
              <div className="relative shrink-0">
                {order.brandId?.logo ? (
                  <div className="w-12 h-12 rounded-xl border border-gray-100 overflow-hidden bg-white p-1">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={order.brandId.logo}
                      alt={order.brandId.name}
                      className="w-full h-full object-contain rounded-lg"
                    />
                  </div>
                ) : (
                  <div className="w-12 h-12 rounded-xl bg-linear-to-br from-blue-50 to-indigo-50 border border-blue-100 flex items-center justify-center text-blue-600 font-bold text-lg shadow-sm">
                    {order.brandId?.name?.charAt(0) || "O"}
                  </div>
                )}
                <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-white flex items-center justify-center bg-white shadow-sm z-10`}>
                   <div className={`w-2.5 h-2.5 rounded-full ${
                     order.orderStatus === 'pending' ? 'bg-amber-500' :
                     order.orderStatus === 'processing' ? 'bg-blue-500' :
                     order.orderStatus === 'shipped' ? 'bg-purple-500' :
                     order.orderStatus === 'delivered' ? 'bg-emerald-500' : 
                     order.orderStatus === 'cancelled' ? 'bg-rose-500' : 'bg-gray-400'
                   }`} />
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="font-bold text-gray-900 transition-colors">
                    {order.orderNumber}
                  </span>
                  <button
                    onClick={(e) => handleCopy(e, order._id, order.orderNumber)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-400 hover:text-blue-600 p-1 hover:bg-blue-50 rounded-md"
                    title="Copy Order ID"
                  >
                    {copiedId === order._id ? (
                      <CheckCircle2 size={12} className="text-green-500" />
                    ) : (
                      <Copy size={12} />
                    )}
                  </button>
                </div>
                <p className="text-sm text-gray-500 flex items-center gap-1.5 font-medium">
                   {order.customer?.name || 'Deleted Customer'}
                </p>
              </div>
            </div>

            {/* Middle Section: Statuses (Hidden on small screens) */}
            <div className="hidden sm:flex flex-col items-end gap-2 mr-6 min-w-25">
              <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${getStatusStyles(order.orderStatus)}`}>
                {(() => {
                  const Icon = getStatusIcon(order.orderStatus);
                  return <Icon size={12} className={`mr-1.5 stroke-[2.5] ${order.orderStatus === 'processing' ? 'animate-spin' : ''}`} />;
                })()}
                {order.orderStatus.charAt(0).toUpperCase() + order.orderStatus.slice(1)}
              </span>
            </div>

            {/* Right Section: Amount & Time */}
            <div className="flex items-center gap-5">
               <div className="text-right flex flex-col items-end">
                  <p className="font-bold text-gray-900 text-lg leading-tight tracking-tight tabular-nums">
                    {formatCurrency(order.totalAmount)}
                  </p>
                  <div className="flex items-center gap-3 text-[11px] font-medium text-gray-400 mt-1">
                     <span className={`flex items-center gap-1 ${getPaymentStyles(order.paymentStatus)} px-1.5 py-0.5 rounded border bg-opacity-50`}>
                       <CreditCard size={10} />
                       {order.paymentStatus.toUpperCase()}
                     </span>
                     <span className="flex items-center gap-1">
                        <Clock size={10} />
                        {formatTime(order.createdAt)}
                     </span>
                  </div>
               </div>
               <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 shadow-sm opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0">
                  <ChevronRight size={16} strokeWidth={2.5} />
               </div>
            </div>
          </motion.div>
        ))}

        {optimisticOrders.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center bg-gray-50/50 rounded-2xl border border-dashed border-gray-200">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-gray-300 mb-4 shadow-sm border border-gray-100">
              <ShoppingBag size={28} />
            </div>
            <p className="text-gray-900 font-bold text-lg">No recent orders</p>
            <p className="text-sm text-gray-500 mt-1">New orders will appear here automatically</p>
          </div>
        )}
      </div>

      <OrderViewModal
        isOpen={isViewModalOpen}
        onClose={() => setIsViewModalOpen(false)}
        order={selectedOrder}
        onStatusUpdate={handleStatusUpdate}
      />
    </div>
  );
}