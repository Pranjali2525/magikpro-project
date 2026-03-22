"use client";

import { Order } from "@/types/order.types";
import { useState } from "react";
import OrderStatusBadge from "./OrderStatusBadge";
import OrderViewModal from "./OrderViewModal";
import ConfirmDialog from "@/components/common/ConfirmDialog";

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

  const handleDeleteClick = (orderId: string, orderNumber: string) => {
    setDeleteConfirm({
      isOpen: true,
      orderId,
      orderNumber
    });
  };

  const handleConfirmDelete = async () => {
    await onDelete(deleteConfirm.orderId);
    setDeleteConfirm({ isOpen: false, orderId: '', orderNumber: '' });
  };

  const handleCancelDelete = () => {
    setDeleteConfirm({ isOpen: false, orderId: '', orderNumber: '' });
  };

  // const formatDate = (dateString: string) => {
  //   const date = new Date(dateString);
  //   return date.toLocaleDateString("en-US", {
  //     year: "numeric",
  //     month: "short",
  //     day: "numeric",
  //     hour: "2-digit",
  //     minute: "2-digit",
  //   });
  // };

  const handleGenerateInvoice = async (orderId: string) => {
    try {
      const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

      const res = await fetch(
        `${BASE_URL}/invoices/generate-from-order/${orderId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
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
      <>
        <div>{formattedDate}</div>
        <div className="text-xs text-gray-500">{formattedTime}</div>
      </>
    );
  };




  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
    }).format(amount);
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

  return (
    <>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        {/* Filters Bar */}
        <div className="mt-0 p-2 border-b bg-gray-50/60">
          <div className="flex flex-wrap items-center gap-3">
            {/* Search */}
            <div className="relative flex-1 min-w-65">
              <input
                type="text"
                placeholder="Search by order number, customer name, email or phone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="h-10 w-full rounded-xl border border-gray-200 bg-white pl-10 pr-4 text-sm text-gray-700 shadow-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <svg
                className="absolute left-3 top-2.5 h-5 w-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>

            <select
              value={paymentFilter}
              onChange={(e) => setPaymentFilter(e.target.value)}
              className="h-10 min-w-36 rounded-xl border border-gray-200 bg-white px-3 text-sm text-gray-700 shadow-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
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
              className="h-10 min-w-36 rounded-xl border border-gray-200 bg-white px-3 text-sm text-gray-700 shadow-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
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
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Order
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Items
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Payment
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="px-6 py-8 text-center text-gray-500"
                  >
                    No orders found
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr key={order._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        {order.brandId?.logo ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={order.brandId.logo}
                            alt={order.brandId.name}
                            className="w-6 h-6 rounded-full mr-2"
                          />
                        ) : (
                          <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-600 mr-2">
                            {order.brandId?.name?.charAt(0)}
                          </div>
                        )}
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {order.orderNumber}
                          </div>
                          <div className="text-xs text-gray-500">
                            {order.brandId?.name}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-900">
                        {order.customer.name}
                      </div>
                      <div className="text-sm text-gray-500">
                        {order.customer.email}
                      </div>
                      <div className="text-xs text-gray-400">
                        {order.customer.phone}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">
                        {order.items.length} item
                        {order.items.length > 1 ? "s" : ""}
                      </div>
                      <div className="text-xs text-gray-500">
                        {order.items
                          .map((item) => item.quantity + "x " + item.name)
                          .join(", ")
                          .substring(0, 30)}
                        {order.items.length > 1 ? "..." : ""}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-semibold text-gray-900">
                        {formatCurrency(order.totalAmount)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="relative">
                        {updatingPaymentId === order._id ? (
                          <div className="flex items-center space-x-2">
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                            <span className="text-xs text-gray-500">
                              Updating...
                            </span>
                          </div>
                        ) : (
                          <select
                            value={order.paymentStatus}
                            onChange={(e) =>
                              handlePaymentStatusChange(
                                order._id,
                                e.target.value,
                              )
                            }
                            className={`text-xs font-medium px-2 py-1 rounded-full border-0 ${order.paymentStatus === "paid"
                                ? "bg-green-100 text-green-800"
                                : order.paymentStatus === "pending"
                                  ? "bg-yellow-100 text-yellow-800"
                                  : order.paymentStatus === "failed"
                                    ? "bg-red-100 text-red-800"
                                    : "bg-gray-100 text-gray-800"
                              }`}
                          >
                            <option value="pending">Pending</option>
                            <option value="paid">Paid</option>
                            <option value="failed">Failed</option>
                            <option value="refunded">Refunded</option>
                          </select>
                        )}
                      </div>
                      {order.paymentMethod && (
                        <div className="text-xs text-gray-500 mt-1">
                          {order.paymentMethod.toUpperCase()}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="relative">
                        {updatingOrderId === order._id ? (
                          <div className="flex items-center space-x-2">
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                            <span className="text-xs text-gray-500">
                              Updating...
                            </span>
                          </div>
                        ) : (
                          <select
                            value={order.orderStatus}
                            onChange={(e) =>
                              handleStatusChange(order._id, e.target.value)
                            }
                            className={`text-xs font-medium px-2 py-1 rounded-full border-0 ${order.orderStatus === "delivered"
                                ? "bg-green-100 text-green-800"
                                : order.orderStatus === "shipped"
                                  ? "bg-blue-100 text-blue-800"
                                  : order.orderStatus === "processing"
                                    ? "bg-purple-100 text-purple-800"
                                    : order.orderStatus === "pending"
                                      ? "bg-yellow-100 text-yellow-800"
                                      : order.orderStatus === "cancelled"
                                        ? "bg-red-100 text-red-800"
                                        : "bg-gray-100 text-gray-800"
                              }`}
                          >
                            <option value="pending">Pending</option>
                            <option value="processing">Processing</option>
                            <option value="shipped">Shipped</option>
                            <option value="delivered">Delivered</option>
                            <option value="cancelled">Cancelled</option>
                            <option value="returned">Returned</option>
                          </select>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatDate(order.createdAt)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button
                        onClick={() => handleViewOrder(order)}
                        className="text-blue-600 hover:text-blue-900 mr-3"
                        title="View Details"
                      >
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                          />
                        </svg>
                      </button>
                      <button
                        onClick={() => handleGenerateInvoice(order._id)}
                        className="text-green-600 hover:text-green-900 mr-3"
                        title="Generate Invoice"
                      >
                        🧾
                      </button>
                      <button
                        onClick={() => handleDeleteClick(order._id, order.orderNumber)}
                        className="text-red-600 hover:text-red-900"
                        title="Delete"
                      >
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      </div>

      {/* View Order Modal */}
      <OrderViewModal
        isOpen={viewModalOpen}
        onClose={() => setViewModalOpen(false)}
        order={selectedOrder}
        onStatusUpdate={onStatusUpdate}
      />

      <ConfirmDialog
        isOpen={deleteConfirm.isOpen}
        title="Delete Order"
        message={`Are you sure you want to delete order "${deleteConfirm.orderNumber}"?`}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </>
  );
}
