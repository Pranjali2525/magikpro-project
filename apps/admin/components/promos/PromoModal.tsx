// components/promos/PromoModal.tsx
"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PromoCode } from "@/types/promo.types";
import { Brand } from "@/types/brand.types";
import { 
  X, 
  Tag, 
  Percent, 
  IndianRupee, 
  Trash2,
  Calendar,
  Ticket,
  Users,
  Hash,
  Info,
  Check,
  Loader2
} from "lucide-react";

interface PromoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => Promise<boolean>;
  promo?: PromoCode | null;
  onDelete?: (id: string) => Promise<boolean>;
  brands: Brand[];
  mode: "create" | "edit";
  defaultBrandId?: string;
}

export default function PromoModal({ isOpen, onClose, onSubmit, promo, onDelete, brands, mode, defaultBrandId }: PromoModalProps) {
  const [formData, setFormData] = useState({
    brandId: defaultBrandId || "",
    code: "",
    description: "",
    discountType: "percentage" as "percentage" | "fixed",
    discountValue: 0,
    minOrderValue: 0,
    maxDiscountAmount: "",
    startDate: "",
    endDate: "",
    usageLimit: "",
    perUserLimit: 1,
    status: "active" as "active" | "inactive"
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isOpen && promo && mode === "edit") {
      setFormData({
        brandId: promo.brandId?._id || "",
        code: promo.code || "",
        description: promo.description || "",
        discountType: promo.discountType || "percentage",
        discountValue: promo.discountValue || 0,
        minOrderValue: promo.minOrderValue || 0,
        maxDiscountAmount: promo.maxDiscountAmount?.toString() || "",
        startDate: promo.startDate ? new Date(promo.startDate).toISOString().split('T')[0] : "",
        endDate: promo.endDate ? new Date(promo.endDate).toISOString().split('T')[0] : "",
        usageLimit: promo.usageLimit?.toString() || "",
        perUserLimit: promo.perUserLimit || 1,
        status: promo.status === "active" ? "active" : "inactive"
      });
    } else if (isOpen) {
      // Set default dates: today to end of year
      const today = new Date().toISOString().split('T')[0];
      const endOfYear = new Date(new Date().getFullYear(), 11, 31).toISOString().split('T')[0];
      
      setFormData({
        brandId: defaultBrandId || "",
        code: "",
        description: "",
        discountType: "percentage",
        discountValue: 0,
        minOrderValue: 0,
        maxDiscountAmount: "",
        startDate: today,
        endDate: endOfYear,
        usageLimit: "",
        perUserLimit: 1,
        status: "active"
      });
    }
    setErrors({});
  }, [promo, mode, isOpen, defaultBrandId]); // isOpen dependency ensures reset on open

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.brandId) newErrors.brandId = "Brand is required";
    if (!formData.code.trim()) newErrors.code = "Promo code is required";
    if (!formData.discountValue || formData.discountValue <= 0) newErrors.discountValue = "Valid discount value is required";
    if (formData.endDate && formData.startDate && formData.endDate < formData.startDate) {
      newErrors.endDate = "End date cannot be before start date";
    }
    if (formData.discountType === 'percentage' && (formData.discountValue > 100 || formData.discountValue < 0)) {
      newErrors.discountValue = "Percentage must be between 0 and 100";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      const firstErrorKey = Object.keys(errors)[0];
      const element = document.getElementsByName(firstErrorKey)[0];
      element?.focus();
      return;
    }
    
    setLoading(true);
    const submitData = {
      ...formData,
      discountValue: Number(formData.discountValue),
      minOrderValue: Number(formData.minOrderValue),
      maxDiscountAmount: formData.maxDiscountAmount ? Number(formData.maxDiscountAmount) : undefined,
      usageLimit: formData.usageLimit ? Number(formData.usageLimit) : undefined,
      perUserLimit: Number(formData.perUserLimit),
      startDate: formData.startDate ? new Date(formData.startDate).toISOString() : undefined,
      endDate: formData.endDate ? new Date(formData.endDate).toISOString() : undefined,
      code: formData.code.toUpperCase().replace(/\s/g, '')
    };
    
    const success = await onSubmit(submitData);
    setLoading(false);
    if (success) onClose();
  };

  const handleDelete = async () => {
    if (onDelete && promo?._id) {
      if (confirm(`Are you sure you want to delete promo code "${promo.code}"?`)) {
        setLoading(true);
        const success = await onDelete(promo._id);
        setLoading(false);
        if (success) onClose();
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity"
          />
          
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md sticky top-0 z-10">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl">
                  <Ticket className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-bold text-slate-800 dark:text-white">
                  {mode === "create" ? "Create Promo Code" : "Edit Promo Code"}
                </h2>
              </div>
              <button 
                onClick={onClose} 
                className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-slate-200 dark:scrollbar-thumb-slate-700">
              <form id="promo-form" onSubmit={handleSubmit} className="space-y-8">
                
                {/* General Info */}
                <div className="space-y-5">
                {mode === "create" && (
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Brand <span className="text-red-500">*</span></label>
                    <select
                      name="brandId"
                      value={formData.brandId}
                      onChange={(e) => setFormData({ ...formData, brandId: e.target.value })}
                      className={`w-full px-4 py-2.5 border rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/50 dark:bg-slate-800 dark:text-slate-100 ${errors.brandId ? 'border-red-500' : 'border-slate-200 dark:border-slate-700'}`}
                    >
                      <option value="">Select Brand</option>
                      {brands.map((brand) => <option key={brand._id} value={brand._id}>{brand.name}</option>)}
                    </select>
                    {errors.brandId && <p className="text-red-500 text-xs mt-1">{errors.brandId}</p>}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Promo Code <span className="text-red-500">*</span></label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                        <Tag className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        name="code"
                        value={formData.code}
                        onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                        className={`w-full pl-10 pr-4 py-2.5 border rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 uppercase transition-all bg-slate-50/50 dark:bg-slate-800 dark:text-slate-100 placeholder-slate-400 font-mono font-medium ${errors.code ? "border-red-500" : "border-slate-200 dark:border-slate-700"}`}
                        placeholder="SAVE20"
                      />
                    </div>
                    {errors.code && <p className="text-red-500 text-xs mt-1">{errors.code}</p>}
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Description</label>
                    <input
                      type="text"
                      name="description"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/50 dark:bg-slate-800 dark:text-slate-100 placeholder-slate-400"
                      placeholder="e.g., 20% off on all products"
                    />
                  </div>
                </div>
                </div>

                {/* Discount Config */}
                <div className="p-5 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-700/50 space-y-5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    <Percent className="w-4 h-4 text-emerald-500" />
                    Discount Configuration
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-slate-500 dark:text-slate-400">Type</label>
                    <select
                      name="discountType"
                      value={formData.discountType}
                      onChange={(e) => setFormData({ ...formData, discountType: e.target.value as "percentage" | "fixed" })}
                      className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-white dark:bg-slate-800 dark:text-slate-100"
                    >
                      <option value="percentage">Percentage (%)</option>
                      <option value="fixed">Fixed Amount (₹)</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-slate-500 dark:text-slate-400">Value <span className="text-red-500">*</span></label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                        {formData.discountType === 'percentage' ? <Percent className="w-4 h-4" /> : <IndianRupee className="w-4 h-4" />}
                      </div>
                      <input
                        type="number"
                        name="discountValue"
                        min="0"
                        value={formData.discountValue}
                        onChange={(e) => setFormData({ ...formData, discountValue: parseFloat(e.target.value) || 0 })}
                        className={`w-full pl-10 pr-4 py-2.5 border rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-white dark:bg-slate-800 dark:text-slate-100 font-medium ${errors.discountValue ? "border-red-500" : "border-slate-200 dark:border-slate-700"}`}
                        placeholder={formData.discountType === "percentage" ? "20" : "100"}
                      />
                    </div>
                    {errors.discountValue && <p className="text-red-500 text-xs mt-1">{errors.discountValue}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-slate-500 dark:text-slate-400">Min Order Value (₹)</label>
                    <input
                      type="number"
                      name="minOrderValue"
                      min="0"
                      value={formData.minOrderValue}
                      onChange={(e) => setFormData({ ...formData, minOrderValue: parseFloat(e.target.value) || 0 })}
                      className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-white dark:bg-slate-800 dark:text-slate-100"
                      placeholder="0 for no minimum"
                    />
                  </div>
                  {formData.discountType === "percentage" && (
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-slate-500 dark:text-slate-400">Max Discount (₹)</label>
                      <input
                        type="number"
                        name="maxDiscountAmount"
                        min="0"
                        value={formData.maxDiscountAmount}
                        onChange={(e) => setFormData({ ...formData, maxDiscountAmount: e.target.value })}
                        className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-white dark:bg-slate-800 dark:text-slate-100"
                        placeholder="Optional"
                      />
                    </div>
                  )}
                  </div>
                </div>

                {/* Scheduling & Limits */}
                <div className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Start Date</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                        <Calendar className="w-4 h-4" />
                      </div>
                    <input
                      type="date"
                      name="startDate"
                      value={formData.startDate}
                      onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                        className={`w-full pl-9 pr-4 py-2.5 border rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/50 dark:bg-slate-800 dark:text-slate-100 ${errors.startDate ? "border-red-500" : "border-slate-200 dark:border-slate-700"}`}
                    />
                    </div>
                    {errors.startDate && <p className="text-red-500 text-xs mt-1">{errors.startDate}</p>}
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">End Date</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                        <Calendar className="w-4 h-4" />
                      </div>
                    <input
                      type="date"
                      name="endDate"
                      value={formData.endDate}
                      min={formData.startDate}
                      onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                        className={`w-full pl-9 pr-4 py-2.5 border rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/50 dark:bg-slate-800 dark:text-slate-100 ${errors.endDate ? "border-red-500" : "border-slate-200 dark:border-slate-700"}`}
                    />
                    </div>
                     {errors.endDate && <p className="text-red-500 text-xs mt-1">{errors.endDate}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                      <Hash className="w-4 h-4 text-slate-400" />
                      Total Limit
                    </label>
                    <input
                      type="number"
                      name="usageLimit"
                      min="1"
                      value={formData.usageLimit}
                      onChange={(e) => setFormData({ ...formData, usageLimit: e.target.value })}
                      className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/50 dark:bg-slate-800 dark:text-slate-100"
                      placeholder="Unlimited"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                      <Users className="w-4 h-4 text-slate-400" />
                      Limit Per User
                    </label>
                    <input
                      type="number"
                      name="perUserLimit"
                      min="1"
                      value={formData.perUserLimit}
                      onChange={(e) => setFormData({ ...formData, perUserLimit: parseInt(e.target.value) || 1 })}
                      className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/50 dark:bg-slate-800 dark:text-slate-100"
                    />
                  </div>
                </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Active Status</span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">Enable or disable this promo code</span>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={formData.status === 'active'}
                    onClick={() => setFormData(prev => ({...prev, status: prev.status === 'active' ? 'inactive' : 'active'}))}
                    className={`${
                      formData.status === 'active' ? 'bg-green-500' : 'bg-slate-200 dark:bg-slate-700'
                    } relative inline-flex h-7 w-12 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2`}
                  >
                    <span
                      aria-hidden="true"
                      className={`${
                        formData.status === 'active' ? 'translate-x-5' : 'translate-x-0'
                      } pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out flex items-center justify-center`}
                    >
                      {formData.status === 'active' && <Check className="w-3.5 h-3.5 text-green-600" />}
                    </span>
                  </button>
                </div>
              </form>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 flex justify-between gap-3 rounded-b-2xl">
                <div>
                  {mode === 'edit' && onDelete && (
                    <button 
                      type="button" 
                      onClick={handleDelete} 
                      disabled={loading}
                    className="px-4 py-2.5 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-700 rounded-xl text-sm font-semibold transition-colors flex items-center gap-2 disabled:opacity-50"
                    >
                      <Trash2 className="w-4 h-4" />
                      Delete
                    </button>
                  )}
                </div>
              <div className="flex gap-3">
                <button 
                  type="button" 
                  onClick={onClose} 
                  className="px-5 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 hover:text-slate-800 dark:hover:text-white transition-all"
                >
                    Cancel
                  </button>
                <button 
                  onClick={handleSubmit} 
                  disabled={loading} 
                  className="px-6 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 disabled:opacity-70 disabled:cursor-not-allowed transition-all shadow-lg shadow-blue-200/50 hover:shadow-blue-300/50 flex items-center gap-2"
                >
                  {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                  {mode === "create" ? "Create Promo" : "Save Changes"}
                  </button>
                </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}