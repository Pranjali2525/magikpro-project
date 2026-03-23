"use client";

import { FileText, Pencil, Trash2 } from "lucide-react";
import ConfirmDialog from "@/components/common/ConfirmDialog";
import { useState } from "react";

interface Invoice {
  _id: string;
  invoiceNumber?: string;
  customer: {
    name: string;
    email?: string;
    phone?: string;
  };
  grandTotal: number;
  paymentStatus: 'PAID' | 'PARTIAL' | 'UNPAID';
  paymentMode: 'CASH' | 'UPI' | 'CARD' | string;
  createdAt: string;
}

interface InvoiceTableProps {
  invoices: Invoice[];
  loading: boolean;
  onEdit: (invoice: Invoice) => void;
  onDelete: (id: string) => void;
}

const statusConfig: Record<string, { label: string; className: string }> = {
  PAID: { label: "Paid", className: "bg-green-100 text-green-800 ring-green-600/20" },
  PARTIAL: { label: "Partial", className: "bg-yellow-100 text-yellow-800 ring-yellow-600/20" },
  UNPAID: { label: "Unpaid", className: "bg-red-100 text-red-800 ring-red-600/20" },
};

const paymentModeConfig: Record<string, { label: string; className: string }> = {
  CASH: { label: "Cash", className: "bg-blue-100 text-blue-800 ring-blue-600/20" },
  UPI: { label: "UPI", className: "bg-purple-100 text-purple-800 ring-purple-600/20" },
  CARD: { label: "Card", className: "bg-orange-100 text-orange-800 ring-orange-600/20" },
};

export default function InvoiceTable({
  invoices,
  loading,
  onEdit,
  onDelete,
}: InvoiceTableProps) {
  const API = process.env.NEXT_PUBLIC_API_URL;
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [openConfirm, setOpenConfirm] = useState(false);

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-10 flex justify-center items-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-4 text-gray-600">Loading invoices...</span>
      </div>
    );
  }

  if (invoices?.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-10 text-center">
        <FileText size={40} className="mx-auto text-gray-300" />
        <h3 className="mt-4 text-lg font-semibold text-gray-800">No invoices found</h3>
        <p className="mt-1 text-sm text-gray-500">Create a new invoice to get started.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg">
      <div className="overflow-x-auto">
        <table className="w-full text-sm min-w-200">

          {/* HEADER */}
          <thead className="bg-gray-50/50">
            <tr className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
              <th className="px-6 py-4">Invoice</th>
              <th className="px-6 py-4">Customer</th>
              <th className="px-6 py-4">Total</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Payment</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>

          {/* BODY */}
          <tbody className="divide-y divide-gray-100">
            {invoices?.map((inv: Invoice) => {
              const currentStatus = statusConfig[inv.paymentStatus] || { label: inv.paymentStatus || "—", className: "bg-gray-100 text-gray-800 ring-gray-500/20" };
              const currentMode = paymentModeConfig[inv.paymentMode] || { label: inv.paymentMode || "—", className: "bg-gray-100 text-gray-800 ring-gray-500/20" };

              return (
                <tr key={inv._id} className="hover:bg-gray-50/50 transition-colors duration-200">

                  <td className="px-6 py-5">
                    <div className="font-bold text-gray-800">{inv.invoiceNumber || "—"}</div>
                    <div className="text-xs text-gray-500">ID: {inv._id.slice(-6)}</div>
                  </td>

                  <td className="px-6 py-5">
                    <div className="font-medium text-gray-800">{inv.customer?.name || "—"}</div>
                    <div className="text-xs text-gray-500">{inv.customer?.email || inv.customer?.phone || ""}</div>
                  </td>

                  <td className="px-6 py-5">
                    <span className="text-base font-bold text-gray-900">
                      ₹{inv.grandTotal?.toFixed(2) || '0.00'}
                    </span>
                  </td>

                  {/* STATUS */}
                  <td className="px-6 py-5">
                    <span className={`inline-flex items-center gap-x-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${currentStatus.className}`}>
                      <svg className="h-1.5 w-1.5 fill-current" viewBox="0 0 6 6" aria-hidden="true">
                        <circle cx={3} cy={3} r={3} />
                      </svg>
                      {currentStatus.label}
                    </span>
                  </td>

                  {/* PAYMENT MODE */}
                  <td className="px-6 py-5">
                    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${currentMode.className}`}>
                      {currentMode.label}
                    </span>
                  </td>

                  <td className="px-6 py-5 text-gray-600">
                    {inv.createdAt
                      ? new Date(inv.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })
                      : "—"}
                  </td>

                  <td className="px-6 py-5 text-right">
                    <div className="flex justify-end items-center gap-1">
                      <button
                        title="View PDF"
                        onClick={() => window.open(`${API}/invoices/pdf/${inv._id}`, "_blank")}
                        className="p-2 rounded-full hover:bg-blue-100 text-blue-600 transition-colors"
                      >
                        <FileText size={18} />
                      </button>

                      <button
                        title="Edit Invoice"
                        onClick={() => onEdit && onEdit(inv)}
                        className="p-2 rounded-full hover:bg-yellow-100 text-yellow-600 transition-colors"
                      >
                        <Pencil size={18} />
                      </button>

                      <button
                        title="Delete Invoice"
                        onClick={() => {
                          setDeleteId(inv._id);
                          setOpenConfirm(true);
                        }}
                        className="p-2 rounded-full hover:bg-red-100 text-red-600 transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>

        </table>
      </div>
      <ConfirmDialog
        isOpen={openConfirm}
        title="Delete Invoice"
        message="Are you sure you want to delete this invoice?"
        confirmText="Delete"
        cancelText="Cancel"
        type="delete"
        icon="danger"
        onCancel={() => {
          setOpenConfirm(false);
          setDeleteId(null);
        }}
        onConfirm={() => {
          if (deleteId) {
            onDelete && onDelete(deleteId);
          }
          setOpenConfirm(false);
          setDeleteId(null);
        }}
      />
    </div>
  );
}