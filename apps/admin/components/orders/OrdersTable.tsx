"use client";

import { Order } from "@/types/order.types";
import { useState } from "react";
import OrderViewModal from "./OrderViewModal";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Eye, 
  Trash2, 
  Search, 
  ShoppingCart, 
  CreditCard, 
  ChevronDown,
  Calendar, 
  User, 
  Package, 
  Loader2,
  X
} from "lucide-react";
import ConfirmDialog from "../common/ConfirmDialog";
import { createPortal } from "react-dom";

interface OrdersTableProps {
  orders: Order[];
  onStatusUpdate: (id: string, status: any) => Promise<boolean>;
  onDelete: (id: string) => Promise<boolean>;
}

export default function OrdersTable({
  orders,
  onStatusUpdate,
  onDelete,
}: OrdersTableProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [paymentFilter, setPaymentFilter] = useState<string>("");
  const [orderToDelete, setOrderToDelete] = useState<Order | null>(null);

  const [updatingOrderId, setUpdatingOrderId] = useState<string | null>(null);
  const [updatingPaymentId, setUpdatingPaymentId] = useState<string | null>(
    null,
  );

  const [deleteConfirm, setDeleteConfirm] = useState<{
    isOpen: boolean;
    orderId: string;
    orderNumber: string;
  }>({
    isOpen: false,
    orderId: '',
    orderNumber: ''
  });

  const handleViewOrder = (order: Order) => {
    setSelectedOrder(order);
    setViewModalOpen(true);
  };

  const handleStatusChange = async (orderId: string, newStatus: string) => {
    setUpdatingOrderId(orderId);
    try {
      await onStatusUpdate(orderId, { orderStatus: newStatus });
    } finally {
      setUpdatingOrderId(null);
    }
  };

  const handlePaymentStatusChange = async (
    orderId: string,
    newStatus: string,
  ) => {
    setUpdatingPaymentId(orderId);
    try {
      await onStatusUpdate(orderId, { paymentStatus: newStatus });
    } finally {
      setUpdatingPaymentId(null);
    }
  };

  const handleDeleteClick = (order: Order) => {
    setOrderToDelete(order);
  };

  const confirmDelete = async () => {
    if (orderToDelete) {
      await onDelete(orderToDelete._id);
      setOrderToDelete(null);
    }
  };

  const handleGenerateInvoice = async (orderId: string) => {
    try {
      const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

      const res = await fetch(
        `${BASE_URL}/invoices/generate-from-order/${orderId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      const data = await res.json();

      if (!res.ok || !data.success) {
        console.error("Backend Error:", data);
        alert(data.message || "Failed to generate invoice");
        return;
      }

      // 🔥 PDF open
      window.open(
        `${BASE_URL}/invoices/pdf/${data.data._id}`,
        "_blank"
      );

    } catch (error) {
      console.error("Invoice Error:", error);
      alert("Error generating invoice");
    }
  };
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const formattedDate = date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric"
    });
    const formattedTime = date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit"
    });
    
    return (
      <div className="flex flex-col">
        <span className="font-medium text-slate-700 dark:text-slate-300">{formattedDate}</span>
        <span className="text-xs text-slate-400">{formattedTime}</span>
      </div>
    );
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
    }).format(amount);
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

  // Filter orders
  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.phone.includes(searchTerm);

    const matchesStatus = statusFilter
      ? order.orderStatus === statusFilter
      : true;
    const matchesPayment = paymentFilter
      ? order.paymentStatus === paymentFilter
      : true;

    return matchesSearch && matchesStatus && matchesPayment;
  });

  if (orders.length === 0) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        className="text-center py-24 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col items-center justify-center"
      >
        <div className="w-24 h-24 bg-blue-50 dark:bg-blue-900/20 rounded-full flex items-center justify-center mb-6">
          <ShoppingCart className="w-12 h-12 text-blue-600" />
        </div>
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">No orders found</h3>
        <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-sm mx-auto leading-relaxed">
          Your order history is currently empty. New orders will appear here once customers start purchasing.
        </p>
      </motion.div>
    );
  }

  return (
    <div className="space-y-6">
        {/* Filters Bar */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
            {/* Search */}
            <div className="relative w-full sm:max-w-md group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-slate-400 dark:text-slate-500 group-focus-within:text-blue-500 transition-colors" />
              </div>
              <input
                type="text"
                placeholder="Search orders..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full pl-10 pr-10 py-3 border border-slate-200 dark:border-slate-700 rounded-xl leading-5 bg-white dark:bg-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 sm:text-sm shadow-sm transition-all hover:border-slate-300 dark:hover:border-slate-600"
              />
              {searchTerm && (
                <button 
                  onClick={() => setSearchTerm("")}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-3 w-full sm:w-auto">
            <select
              value={paymentFilter}
              onChange={(e) => setPaymentFilter(e.target.value)}
                className="px-4 py-3 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 bg-white dark:bg-slate-900 dark:text-slate-100 cursor-pointer"
            >
              <option value="">All Payment Status</option>
              <option value="pending">Pending</option>
              <option value="paid">Paid</option>
              <option value="failed">Failed</option>
              <option value="refunded">Refunded</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-3 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 bg-white dark:bg-slate-900 dark:text-slate-100 cursor-pointer"
            >
              <option value="">All Order Status</option>
              <option value="pending">Pending</option>
              <option value="processing">Processing</option>
              <option value="shipped">Shipped</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
              <option value="returned">Returned</option>
            </select>
          </div>
        </div>

        {/* Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
            <thead className="bg-slate-50/80 dark:bg-slate-800/80 backdrop-blur-sm sticky top-0 z-10">
              <tr>
                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Order</th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Customer</th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Items</th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Total</th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Payment</th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Status</th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Date</th>
                <th scope="col" className="px-6 py-4 text-right text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-slate-900 divide-y divide-slate-100 dark:divide-slate-800">
              <AnimatePresence>
                {filteredOrders.length === 0 ? (
                  <motion.tr
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <td colSpan={8} className="px-6 py-12 text-center text-slate-500 dark:text-slate-400">
                      No matching orders found
                    </td>
                  </motion.tr>
                ) : (
                  filteredOrders.map((order, index) => (
                    <motion.tr 
                      key={order._id} 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors group"
                    >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                          <div className="h-10 w-10 shrink-0 relative rounded-full overflow-hidden border border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 flex items-center justify-center">
                            {order.brandId?.logo ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img src={order.brandId.logo} alt={order.brandId.name} className="h-full w-full object-cover" />
                            ) : (
                              <span className="text-xs font-bold text-slate-500">{order.brandId?.name?.charAt(0)}</span>
                            )}
                          </div>
                          <div className="ml-3">
                            <div className="text-sm font-semibold text-slate-900 dark:text-white font-mono">
                            {order.orderNumber}
                          </div>
                            <div className="text-xs text-slate-500 dark:text-slate-400">
                            {order.brandId?.name}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="text-sm font-medium text-slate-900 dark:text-slate-100">{order.customer.name}</span>
                          <span className="text-xs text-slate-500 dark:text-slate-400">
                        {order.customer.email}
                          </span>
                          <span className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
                        {order.customer.phone}
                          </span>
                        </div>
                    </td>
                    <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <div className="text-sm text-slate-700 dark:text-slate-300 flex items-center gap-1">
                            <Package className="w-3.5 h-3.5 text-slate-400" />
                            <span>{order.items.length} item{order.items.length > 1 ? "s" : ""}</span>
                      </div>
                          <span className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-1 max-w-37.5" title={order.items.map(i => i.name).join(", ")}>
                        {order.items
                              .map((item) => `${item.quantity}x ${item.name}`)
                          .join(", ")
                            }
                          </span>
                        </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-bold text-slate-900 dark:text-white">
                        {formatCurrency(order.totalAmount)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex flex-col gap-1">
                          <div className="relative w-fit">
                        {updatingPaymentId === order._id ? (
                          <div className="flex items-center space-x-2">
                                <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
                          </div>
                        ) : (
                          <select
                            value={order.paymentStatus}
                            onChange={(e) =>
                                  handlePaymentStatusChange(order._id, e.target.value)
                            }
                                className={`text-xs font-medium px-2.5 py-1 rounded-full border appearance-none pr-6 cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-1 dark:focus:ring-offset-slate-900 focus:ring-blue-500 transition-all ${getStatusColor(order.paymentStatus)}`}
                          >
                            <option value="pending">Pending</option>
                            <option value="paid">Paid</option>
                            <option value="failed">Failed</option>
                            <option value="refunded">Refunded</option>
                          </select>
                        )}
                         <ChevronDown
                            size={14}
                            className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-slate-500"
                          />
                            {/* Custom arrow for select if needed, or rely on native */}
                      </div>
                      {order.paymentMethod && (
                            <div className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 flex items-center gap-1">
                              <CreditCard className="w-3 h-3" />
                          {order.paymentMethod.toUpperCase()}
                        </div>
                      )}
                        </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                        <div className="relative w-fit">
                        {updatingOrderId === order._id ? (
                          <div className="flex items-center space-x-2">
                              <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
                          </div>
                        ) : (
                          <select
                            value={order.orderStatus}
                              onChange={(e) => handleStatusChange(order._id, e.target.value)}
                              className={`text-xs font-medium px-2.5 py-1 rounded-full border appearance-none pr-6 cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-1 dark:focus:ring-offset-slate-900 focus:ring-blue-500 transition-all ${getStatusColor(order.orderStatus)}`}
                              style={{ backgroundImage: 'none' }}
                          >
                            <option value="pending">Pending</option>
                            <option value="processing">Processing</option>
                            <option value="shipped">Shipped</option>
                            <option value="delivered">Delivered</option>
                            <option value="cancelled">Cancelled</option>
                            <option value="returned">Returned</option>
                          </select>
                        )}
                        <ChevronDown
                            size={14}
                            className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-slate-500"
                          />
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      {formatDate(order.createdAt)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleViewOrder(order)}
                          className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                          title="View Order"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      <button
                        onClick={() => handleGenerateInvoice(order._id)}
                        className="text-green-600 hover:text-green-900 mr-3"
                        title="Generate Invoice"
                      >
                        🧾
                      </button>
                        <button
                          onClick={() => handleDeleteClick(order)}
                          className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                          title="Delete Order"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))
              )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>

      </div>

      {/* Delete Confirmation Dialog */}
      {orderToDelete && createPortal(
        <ConfirmDialog
          isOpen={!!orderToDelete}
          title="Delete Order"
          message={`Are you sure you want to delete order #${orderToDelete.orderNumber}? This action cannot be undone.`}
          onConfirm={confirmDelete}
          onCancel={() => setOrderToDelete(null)}
        />,
        document.body
      )}

      {/* View Order Modal */}
      {viewModalOpen && (
        <OrderViewModal
        isOpen={viewModalOpen}
        onClose={() => setViewModalOpen(false)}
        order={selectedOrder}
        onStatusUpdate={onStatusUpdate}
      />
      )}
    </div>
  );
}
