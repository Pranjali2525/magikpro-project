// components/promos/PromoTable.tsx
"use client";

import { Power, Edit2, Trash2 } from "lucide-react";
import { PromoCode } from "@/types/promo.types";
import { useState } from "react";
import PromoModal from "./PromoModal";

interface PromoTableProps {
  promos: PromoCode[];
  onStatusToggle: (id: string) => Promise<boolean>;
  onDelete: (id: string) => Promise<boolean>;
  onEdit: (promo: PromoCode) => void;
  onCreate?: () => void;
}

export default function PromoTable({ promos, onStatusToggle, onDelete, onEdit, onCreate }: PromoTableProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("");

  const handleDelete = async (id: string, code: string) => {
    if (confirm(`Are you sure you want to delete promo code "${code}"?`)) {
      await onDelete(id);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">Active</span>;
      case "inactive":
        return <span className="px-2 py-1 bg-gray-100 text-gray-800 text-xs font-medium rounded-full">Inactive</span>;
      case "expired":
        return <span className="px-2 py-1 bg-red-100 text-red-800 text-xs font-medium rounded-full">Expired</span>;
      default:
        return null;
    }
  };

  const filteredPromos = promos.filter(promo => {
    const matchesSearch = 
      promo.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (promo.description?.toLowerCase().includes(searchTerm.toLowerCase()) ?? false);
    const matchesStatus = statusFilter ? promo.status === statusFilter : true;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
      {/* Filters */}
      <div className="p-5 border-b border-gray-200">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Search by code or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
            />
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          <div className="flex items-center gap-4">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors bg-white"
            >
              <option value="">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="expired">Expired</option>
            </select>

            <button
              onClick={onCreate}
              className="flex items-center justify-center space-x-2 px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 whitespace-nowrap text-sm font-semibold"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span>Create Promo</span>
            </button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Code</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Discount</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Min Order</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Valid Period</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Usage</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredPromos.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-6 py-8 text-center text-gray-500">No promo codes found</td>
              </tr>
            ) : (
              filteredPromos.map((promo) => (
                <tr key={promo._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <span className="font-mono font-bold text-blue-600">{promo.code}</span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate">
                    {promo.description || "-"}
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-medium">
                      {promo.discountType === "percentage" 
                        ? `${promo.discountValue}% off` 
                        : `₹${promo.discountValue} off`}
                    </span>
                    {promo.maxDiscountAmount && promo.discountType === "percentage" && (
                      <div className="text-xs text-gray-500">Max ₹{promo.maxDiscountAmount}</div>
                    )}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    {promo.minOrderValue ? `₹${promo.minOrderValue}` : "No min"}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <div>{formatDate(promo.startDate)}</div>
                    <div className="text-gray-500">to {formatDate(promo.endDate)}</div>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <div>{promo.usedCount} / {promo.usageLimit || "∞"}</div>
                    <div className="text-xs text-gray-500">{promo.perUserLimit} per user</div>
                  </td>
                  <td className="px-6 py-4">
                    {getStatusBadge(promo.status)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => onStatusToggle(promo._id)}
                        disabled={promo.status === 'expired'}
                        className={`p-2 rounded-full transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${
                          promo.status === "active" 
                            ? 'text-green-700 bg-green-100 hover:bg-green-200 ring-1 ring-green-200' 
                            : 'text-gray-500 bg-gray-100 hover:bg-gray-200 hover:text-gray-700'
                        }`}
                        title={promo.status === "active" ? "Deactivate" : "Activate"}
                      >
                        <Power className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onEdit(promo)}
                        className="p-2 text-blue-700 hover:bg-blue-100 bg-blue-50 rounded-full transition-all duration-200 ring-1 ring-blue-100"
                        title="Edit"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(promo._id, promo.code)}
                        className="p-2 text-red-700 hover:bg-red-100 bg-red-50 rounded-full transition-all duration-200 ring-1 ring-red-100"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}