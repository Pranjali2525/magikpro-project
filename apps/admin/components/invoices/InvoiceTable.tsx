"use client";

import { Eye, FileText, Pencil, Trash2 } from "lucide-react";
import ConfirmDialog from "@/components/common/ConfirmDialog"; 
import { useState } from "react";



export default function InvoiceTable({
  invoices,
  loading,
  onEdit,
  onDelete,
}: any) {
  const API = process.env.NEXT_PUBLIC_API_URL;
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [openConfirm, setOpenConfirm] = useState(false);

  if (loading) return <div className="p-4">Loading...</div>;

  return (
    <div className="bg-white rounded-xl shadow overflow-hidden">
      <table className="w-full">

        {/* HEADER */}
        <thead className="bg-gray-50">
          <tr className="text-left text-gray-500 text-sm">
            <th className="p-4">Invoice</th>
            <th>Customer</th>
            <th>Total</th>
            <th>Status</th>
            <th>Payment</th>
            <th>Date</th>
            <th className="text-right pr-4">Actions</th>
          </tr>
        </thead>

        {/* BODY */}
        <tbody>
          {invoices?.length === 0 && (
            <tr>
              <td colSpan={6} className="text-center p-6 text-gray-400">
                No invoices found
              </td>
            </tr>
          )}

          {invoices?.map((inv: any) => (
            <tr key={inv._id} className="border-t hover:bg-gray-50">

              <td className="p-4 font-medium">
                {inv.invoiceNumber || "—"}
              </td>

              <td>{inv.customer?.name || "—"}</td>

              <td className="font-semibold">
                ₹{inv.grandTotal?.toFixed(2) || 0}
              </td>

              {/* ✅ PAYMENT MODE */}
              {/* STATUS */}
              <td>
                <span
                  className={`px-2 py-1 text-xs rounded-full ${inv.paymentStatus === "PAID"
                      ? "bg-green-100 text-green-600"
                      : inv.paymentStatus === "PARTIAL"
                        ? "bg-yellow-100 text-yellow-600"
                        : "bg-red-100 text-red-600"
                    }`}
                >
                  {inv.paymentStatus || "—"}
                </span>
              </td>

              {/* PAYMENT MODE */}
              <td>
                <span
                  className={`px-2 py-1 text-xs rounded-full font-medium ${inv.paymentMode === "CASH"
                      ? "bg-blue-100 text-blue-600"
                      : inv.paymentMode === "UPI"
                        ? "bg-purple-100 text-purple-600"
                        : inv.paymentMode === "CARD"
                          ? "bg-orange-100 text-orange-600"
                          : "bg-gray-100 text-gray-600"
                    }`}
                >
                  {inv.paymentMode || "—"}
                </span>
              </td>

              <td>
                {inv.createdAt
                  ? new Date(inv.createdAt).toLocaleDateString()
                  : "—"}
              </td>

              <td className="text-right pr-4">
                <div className="flex justify-end gap-3">
                  <button
                    onClick={() =>
                      window.open(`${API}/invoices/pdf/${inv._id}`, "_blank")
                    }
                    className="text-blue-600 hover:text-blue-800"
                  >
                    <FileText size={18} />
                  </button>

                  <button
                    onClick={() => onEdit && onEdit(inv)}
                    className="text-yellow-600 hover:text-yellow-800"
                  >
                    <Pencil size={18} />
                  </button>

                  <button
                    onClick={() => {
                      setDeleteId(inv._id);
                      setOpenConfirm(true);
                    }}
                    className="text-red-600 hover:text-red-800"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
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