// components/promos/PromoTable.tsx
"use client";

import { 
  Power, 
  Edit2, 
  Trash2, 
  Search, 
  Ticket, 
  Plus, 
  Copy, 
  Check, 
  Calendar,
  Percent,
  DollarSign
} from "lucide-react";
import { PromoCode } from "@/types/promo.types";
import { useState } from "react";
import PromoModal from "./PromoModal";
import { motion } from "framer-motion";
import ConfirmDialog from "@/components/common/ConfirmDialog";

interface PromoTableProps {
  promos: PromoCode[];
  onStatusToggle: (id: string) => Promise<boolean>;
  onDelete: (id: string) => Promise<boolean>;
  onEdit: (promo: PromoCode) => void;
  onCreate?: () => void;
}

export default function PromoTable({ promos, onStatusToggle, onDelete, onEdit, onCreate }: PromoTableProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const [deleteConfirm, setDeleteConfirm] = useState<{
    isOpen: boolean;
    promoId: string;
    promoCode: string;
  }>({
    isOpen: false,
    promoId: '',
    promoCode: ''
  });

  const [statusConfirm, setStatusConfirm] = useState<{
    isOpen: boolean;
    promoId: string;
    promoCode: string;
    currentStatus: string;
  }>({
    isOpen: false,
    promoId: '',
    promoCode: '',
    currentStatus: ''
  });

  // const handleDelete = async (id: string, code: string) => {
  //   if (confirm(`Are you sure you want to delete promo code "${code}"?`)) {
  //     await onDelete(id);
  //   }
  // };

  const handleDeleteClick = (id: string, code: string) => {
    setDeleteConfirm({
      isOpen: true,
      promoId: id,
      promoCode: code
    });
  };

  const handleConfirmDelete = async () => {
    await onDelete(deleteConfirm.promoId);
    setDeleteConfirm({ isOpen: false, promoId: '', promoCode: '' });
  };

  const handleCancelDelete = () => {
    setDeleteConfirm({ isOpen: false, promoId: '', promoCode: '' });
  };

  // ✅ Add new handlers for Status Toggle
  const handleStatusToggleClick = (id: string, code: string, currentStatus: string) => {
    setStatusConfirm({
      isOpen: true,
      promoId: id,
      promoCode: code,
      currentStatus
    });
  };

  const handleConfirmStatusToggle = async () => {
    await onStatusToggle(statusConfirm.promoId);
    setStatusConfirm({ isOpen: false, promoId: '', promoCode: '', currentStatus: '' });
  };

  const handleCancelStatusToggle = () => {
    setStatusConfirm({ isOpen: false, promoId: '', promoCode: '', currentStatus: '' });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const getStatusBadge = (status: string) => {
    const styles = status === 'active' 
      ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
      : status === 'expired'
      ? "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
      : "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400";
    
    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${styles}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const filteredPromos = promos.filter(promo => {
    const matchesSearch = 
      promo.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (promo.description?.toLowerCase().includes(searchTerm.toLowerCase()) ?? false);
    const matchesStatus = statusFilter === "all" ? true : promo.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  if (promos.length === 0) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        className="text-center py-24 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col items-center justify-center"
      >
        <div className="w-24 h-24 bg-blue-50 dark:bg-blue-900/20 rounded-full flex items-center justify-center mb-6">
          <Ticket className="w-12 h-12 text-blue-600" />
        </div>
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">No promotions found</h3>
        <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-sm mx-auto leading-relaxed">
          Get started by creating your first promo code to boost sales.
        </p>
        {onCreate && (
          <button
            onClick={onCreate}
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-200/50 hover:shadow-blue-300/50 font-medium"
          >
            <Plus className="w-5 h-5 mr-2" />
            Create Promo
          </button>
        )}
      </motion.div>
    );
  }

  return (
    <>
    <div className="bg-white rounded-lg shadow overflow-hidden">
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
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          </div>

        <div className="flex gap-3 w-full sm:w-auto">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 bg-white dark:bg-slate-900 dark:text-slate-100"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="expired">Expired</option>
          </select>

          {onCreate && (
            <button
              onClick={onCreate}
              className="flex items-center justify-center px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-all shadow-lg shadow-blue-200/50 hover:shadow-blue-300/50 font-medium whitespace-nowrap"
            >
              <Plus className="w-5 h-5 sm:mr-2" />
              <span className="hidden sm:inline">Create</span>
            </button>
          )}
        </div>
      </div>
      </div>

      {/* Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
            <thead className="bg-slate-50/80 dark:bg-slate-800/80 backdrop-blur-sm sticky top-0 z-10">
              <tr>
                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Code</th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Discount</th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Usage</th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Validity</th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Status</th>
                <th scope="col" className="px-6 py-4 text-right text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-slate-900 divide-y divide-slate-100 dark:divide-slate-800">
              {filteredPromos.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-500 dark:text-slate-400">
                    No matching promotions found
                  </td>
                </tr>
              ) : (
                filteredPromos.map((promo) => (
                <tr key={promo._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="font-mono font-bold text-blue-600">{promo.code}</div>
                      <div className="text-sm text-gray-600 max-w-xs truncate" title={promo.description}>
                        {promo.description || "-"}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <span className="font-medium">
                          {promo.discountType === "percentage"
                            ? `${promo.discountValue}% off`
                            : `₹${promo.discountValue} off`}
                        </span>
                        {promo.maxDiscountAmount && promo.discountType === "percentage" && (
                          <div className="text-xs text-gray-500">Max ₹{promo.maxDiscountAmount}</div>
                        )}
                      </div>
                      <div className="text-xs text-gray-500">
                        Min. order: {promo.minOrderValue ? `₹${promo.minOrderValue}` : "None"}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <div>{promo.usedCount} / {promo.usageLimit || "∞"}</div>
                      <div className="text-xs text-gray-500">{promo.perUserLimit} per user</div>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <div>{formatDate(promo.startDate)}</div>
                      <div className="text-gray-500">to {formatDate(promo.endDate)}</div>
                    </td>
                    <td className="px-6 py-4">
                      {getStatusBadge(promo.status)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => handleStatusToggleClick(promo._id, promo.code, promo.status)}
                          className={`p-2 rounded-lg transition-colors ${promo.status === "active"
                              ? 'text-yellow-600 hover:bg-yellow-50'
                              : 'text-green-600 hover:bg-green-50'
                            }`}
                          title={promo.status === "active" ? "Deactivate" : "Activate"}
                        >
                          <Power className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onEdit(promo)}
                          className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteClick(promo._id, promo.code)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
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

      <ConfirmDialog
        isOpen={statusConfirm.isOpen}
        title={statusConfirm.currentStatus === "active" ? "Deactivate Promo Code" : "Activate Promo Code"}
        message={`Are you sure you want to ${statusConfirm.currentStatus === "active" ? 'deactivate' : 'activate'} promo code "${statusConfirm.promoCode}"?`}
        onConfirm={handleConfirmStatusToggle}
        onCancel={handleCancelStatusToggle}
        confirmText={statusConfirm.currentStatus === "active" ? "Deactivate" : "Activate"}
        confirmButtonColor={statusConfirm.currentStatus === "active" ? "bg-orange-600" : "bg-green-600"}
      />
      </div>
      </>
  ); 
}