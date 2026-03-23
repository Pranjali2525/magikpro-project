"use client";

import { Order } from "@/types/order.types";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  X, User, Mail, Phone, MapPin, Calendar, 
  CreditCard, Truck, Package, Save, 
  Receipt, ShoppingBag, Banknote, Printer, Clock
} from "lucide-react";

interface OrderViewModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: Order | null;
  onStatusUpdate: (id: string, data: any) => Promise<boolean>;
}

export default function OrderViewModal({ isOpen, onClose, order, onStatusUpdate }: OrderViewModalProps) {
  const [updating, setUpdating] = useState(false);
  const [trackingNumber, setTrackingNumber] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (order) {
      setTrackingNumber(order.trackingNumber || "");
      setNotes(order.notes || "");
    } else {
      setTrackingNumber("");
      setNotes("");
    }
  }, [order]);

  if (!isOpen) return null;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const handleStatusUpdate = async (field: string, value: string) => {
    if (!order) return;
    setUpdating(true);
    await onStatusUpdate(order._id, { [field]: value });
    setUpdating(false);
  };

  const handleSaveTracking = async () => {
    if (!order) return;
    setUpdating(true);
    await onStatusUpdate(order._id, { trackingNumber, notes });
    setUpdating(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "delivered":
      case "paid":
        return "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-400 dark:border-emerald-800";
      case "shipped":
        return "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800";
      case "processing":
        return "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-900/20 dark:text-purple-400 dark:border-purple-800";
      case "pending":
        return "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-800";
      case "cancelled":
      case "failed":
        return "bg-red-50 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800";
      case "returned":
      case "refunded":
        return "bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-900/20 dark:text-orange-400 dark:border-orange-800";
      default:
        return "bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700";
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="relative bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-hidden flex flex-col"
        >
          {!order ? (
            <div className="p-20 text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-4 text-slate-500 dark:text-slate-400">Loading order details...</p>
            </div>
          ) : (
            <>
              {/* Header */}
              <div className="relative bg-linear-to-r from-blue-600 to-indigo-600 p-6 sm:p-8 shrink-0">
                <div className="flex items-start justify-between relative z-10">
                  <div className="text-white">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-white/20 backdrop-blur-md rounded-lg">
                        <Receipt className="w-6 h-6 text-white" />
                      </div>
                      <h2 className="text-2xl font-bold tracking-tight">Order #{order.orderNumber}</h2>
                    </div>
                    <div className="flex items-center gap-4 text-blue-100 text-sm font-medium">
                      <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {formatDate(order.createdAt)}</span>
                      {order.brandId && (
                        <span className="flex items-center gap-1.5 px-2 py-0.5 bg-white/10 rounded-full text-xs border border-white/10">
                          {order.brandId.name}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    
                    <button
                      onClick={onClose}
                      className="p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors backdrop-blur-md"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                </div>
                {/* Decorative background circle */}
                <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto p-6 sm:p-8 scrollbar-thin scrollbar-thumb-slate-200 dark:scrollbar-thumb-slate-800">
                
                {/* Status Control Panel */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                  <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
                    <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 block">Order Status</label>
                    <select
                      value={order.orderStatus}
                      onChange={(e) => handleStatusUpdate("orderStatus", e.target.value)}
                      disabled={updating}
                      className={`w-full px-3 py-2 rounded-lg border text-sm font-medium focus:outline-none focus:ring-2 focus:ring-offset-1 dark:focus:ring-offset-slate-900 transition-all cursor-pointer ${getStatusColor(order.orderStatus)}`}
                    >
                      <option value="pending">Pending</option>
                      <option value="processing">Processing</option>
                      <option value="shipped">Shipped</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                      <option value="returned">Returned</option>
                    </select>
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
                    <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 block">Payment Status</label>
                    <select
                      value={order.paymentStatus}
                      onChange={(e) => handleStatusUpdate("paymentStatus", e.target.value)}
                      disabled={updating}
                      className={`w-full px-3 py-2 rounded-lg border text-sm font-medium focus:outline-none focus:ring-2 focus:ring-offset-1 dark:focus:ring-offset-slate-900 transition-all cursor-pointer ${getStatusColor(order.paymentStatus)}`}
                    >
                      <option value="pending">Pending</option>
                      <option value="paid">Paid</option>
                      <option value="failed">Failed</option>
                      <option value="refunded">Refunded</option>
                    </select>
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-100 dark:border-slate-800 flex flex-col justify-center">
                    <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1 block">Payment Method</label>
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 bg-white dark:bg-slate-700 rounded text-slate-600 dark:text-slate-300 shadow-sm">
                        <CreditCard className="w-4 h-4" />
                      </div>
                      <span className="font-semibold text-slate-800 dark:text-white capitalize">{order.paymentMethod || "N/A"}</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Left Column: Items & Summary */}
                  <div className="lg:col-span-2 space-y-8">
                    {/* Order Items */}
                    <div className="bg-white dark:bg-slate-900 rounded-xl">
                      <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
                        <ShoppingBag className="w-5 h-5 text-blue-500" />
                        Order Items
                      </h3>
                      <div className="space-y-3">
                        {(order.items || []).map((item, index) => (
                          <div key={index} className="flex items-center gap-4 p-4 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-16 h-16 shrink-0 bg-slate-100 dark:bg-slate-700 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-600">
                              {item.productId?.images?.[0] ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img src={item.productId.images[0]} alt={item.name} className="w-full h-full object-cover" />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center text-slate-400">
                                  <Package className="w-6 h-6" />
                                </div>
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-semibold text-slate-800 dark:text-white truncate">{item.name}</p>
                              <p className="text-sm text-slate-500 dark:text-slate-400">Qty: {item.quantity} × {formatCurrency(item.price)}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-slate-900 dark:text-white">{formatCurrency(item.total)}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Order Summary */}
                    <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-800">
                      <h3 className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider mb-4">Financial Summary</h3>
                      <div className="space-y-3 text-sm">
                        <div className="flex justify-between text-slate-600 dark:text-slate-400">
                          <span>Subtotal</span>
                          <span className="font-medium text-slate-900 dark:text-white">{formatCurrency(order.subtotal)}</span>
                        </div>
                        {order.tax > 0 && (
                          <div className="flex justify-between text-slate-600 dark:text-slate-400">
                            <span>Tax</span>
                            <span className="font-medium text-slate-900 dark:text-white">+ {formatCurrency(order.tax)}</span>
                          </div>
                        )}
                        {order.shippingCost > 0 && (
                          <div className="flex justify-between text-slate-600 dark:text-slate-400">
                            <span>Shipping</span>
                            <span className="font-medium text-slate-900 dark:text-white">+ {formatCurrency(order.shippingCost)}</span>
                          </div>
                        )}
                        {order.discount > 0 && (
                          <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-medium">
                            <span>Discount</span>
                            <span>- {formatCurrency(order.discount)}</span>
                          </div>
                        )}
                        <div className="pt-3 mt-3 border-t border-slate-200 dark:border-slate-700 flex justify-between items-end">
                          <span className="font-bold text-slate-800 dark:text-white text-base">Total Amount</span>
                          <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">{formatCurrency(order.totalAmount)}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Customer & Logistics */}
                  <div className="space-y-6">
                    {/* Customer Info */}
                    <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 p-5 shadow-sm">
                      <h3 className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                        <User className="w-4 h-4 text-indigo-500" />
                        Customer
                      </h3>
                      <div className="space-y-4">
                        <div className="flex items-start gap-3">
                          <User className="w-4 h-4 text-slate-400 mt-0.5" />
                          <div>
                            <p className="text-sm font-semibold text-slate-900 dark:text-white">{order.customer?.name || 'N/A'}</p>
                            <p className="text-xs text-slate-500">Customer</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <Mail className="w-4 h-4 text-slate-400 mt-0.5" />
                          <div>
                            <p className="text-sm font-medium text-slate-700 dark:text-slate-300 break-all">{order.customer?.email || 'N/A'}</p>
                            <p className="text-xs text-slate-500">Email</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <Phone className="w-4 h-4 text-slate-400 mt-0.5" />
                          <div>
                            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{order.customer?.phone || 'N/A'}</p>
                            <p className="text-xs text-slate-500">Phone</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Shipping Address */}
                    <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 p-5 shadow-sm">
                      <h3 className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-red-500" />
                        Delivery Address
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {order.customer?.address}
                        {order.customer?.city && <>, {order.customer.city}</>}
                        {order.customer?.state && <>, {order.customer.state}</>}
                        {order.customer?.pincode && <br />}
                        {order.customer?.pincode}
                      </p>
                    </div>

                    {/* Tracking & Notes */}
                    <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800 p-5">
                      <h3 className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                        <Truck className="w-4 h-4 text-orange-500" />
                        Logistics
                      </h3>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
                            Tracking Number
                          </label>
                          <div className="relative">
                            <input
                              type="text"
                              value={trackingNumber}
                              onChange={(e) => setTrackingNumber(e.target.value)}
                              className="w-full pl-9 pr-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400"
                              placeholder="e.g. TRK123456789"
                            />
                            <Truck className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                          </div>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
                            Internal Notes
                          </label>
                          <textarea
                            rows={3}
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400 resize-none"
                            placeholder="Private notes about this order..."
                          />
                        </div>
                      </div>
                      <button
                        onClick={handleSaveTracking}
                        disabled={updating}
                        className="w-full mt-4 flex items-center justify-center gap-2 px-4 py-2 bg-slate-900 dark:bg-blue-600 text-white rounded-lg hover:bg-slate-800 dark:hover:bg-blue-700 transition-all disabled:opacity-70 text-sm font-medium shadow-lg shadow-slate-200 dark:shadow-none"
                      >
                        <Save className="w-4 h-4" />
                        {updating ? "Saving..." : "Save Details"}
                      </button>
                    </div>

                    {/* Order Timeline */}
                    <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 p-5 shadow-sm">
                      <h3 className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                        <Clock className="w-4 h-4 text-blue-500" />
                        Order Timeline
                      </h3>
                      <div className="relative pl-4 space-y-6">
                        {/* Vertical Connector Line */}
                        <div className="absolute left-0 top-2 bottom-2 w-0.5 bg-slate-100 dark:bg-slate-800" />
                        
                        {/* Dynamic History or Fallback */}
                        {((order as any).statusHistory?.length > 0) ? (
                          [...(order as any).statusHistory].reverse().map((history: any, index: number) => (
                            <div key={index} className="relative">
                              <div className={`absolute -left-5.25 top-1.5 h-2.5 w-2.5 rounded-full border-2 border-white dark:border-slate-900 ${index === 0 ? 'bg-blue-500 ring-2 ring-blue-100 dark:ring-blue-900/30' : 'bg-slate-300 dark:bg-slate-600'}`} />
                              <div className="flex flex-col">
                                <span className="text-sm font-medium text-slate-800 dark:text-white capitalize">
                                  {history.status.replace(/_/g, ' ')}
                                </span>
                                <span className="text-xs text-slate-500 dark:text-slate-400">
                                  {formatDate(history.date || history.timestamp || new Date().toISOString())}
                                </span>
                                {history.comment && (
                                  <span className="text-xs text-slate-400 mt-1 italic">{history.comment}</span>
                                )}
                              </div>
                            </div>
                          ))
                        ) : (
                          <>
                            <div className="relative">
                              <div className="absolute -left-5.25 top-1.5 h-2.5 w-2.5 rounded-full bg-blue-500 ring-2 ring-blue-100 dark:ring-blue-900/30 border-2 border-white dark:border-slate-900" />
                              <div className="flex flex-col">
                                <span className="text-sm font-medium text-slate-800 dark:text-white capitalize">{order.orderStatus}</span>
                                <span className="text-xs text-slate-500 dark:text-slate-400">{formatDate(order.updatedAt)}</span>
                              </div>
                            </div>
                            <div className="relative">
                              <div className="absolute -left-5.25 top-1.5 h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600 border-2 border-white dark:border-slate-900" />
                              <div className="flex flex-col">
                                <span className="text-sm font-medium text-slate-800 dark:text-white">Order Placed</span>
                                <span className="text-xs text-slate-500 dark:text-slate-400">{formatDate(order.createdAt)}</span>
                              </div>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </>
          )}
        </motion.div>
      </div>
    </div>
  );
}