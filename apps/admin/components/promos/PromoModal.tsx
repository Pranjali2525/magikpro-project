// components/promos/PromoModal.tsx
"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PromoCode } from "@/types/promo.types";
import { Brand } from "@/types/brand.types";
import { X, Tag, Percent, IndianRupee, Trash2 } from "lucide-react";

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

const Switch = ({ checked, onChange }: { checked: boolean; onChange: (checked: boolean) => void }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    onClick={() => onChange(!checked)}
    className={`${
      checked ? 'bg-blue-600' : 'bg-gray-200'
    } relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2`}
  >
    <span
      aria-hidden="true"
      className={`${
        checked ? 'translate-x-5' : 'translate-x-0'
      } pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out`}
    />
  </button>
);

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
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />
          
          <div className="flex min-h-full items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col"
            >
              <div className="flex items-center justify-between p-5 border-b border-gray-200 sticky top-0 bg-white/80 backdrop-blur-lg rounded-t-2xl z-10">
                <h2 className="text-xl font-bold text-gray-800">
                  {mode === "create" ? "Create Promo Code" : "Edit Promo Code"}
                </h2>
                <button onClick={onClose} className="p-1.5 rounded-full text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-6 overflow-y-auto">
                {mode === "create" && (
                  <div>
                    <label className="block text-sm font-medium mb-1 text-gray-700">Brand <span className="text-red-500">*</span></label>
                    <select
                      name="brandId"
                      value={formData.brandId}
                      onChange={(e) => setFormData({ ...formData, brandId: e.target.value })}
                      className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${errors.brandId ? 'border-red-500' : 'border-gray-300'}`}
                    >
                      <option value="">Select Brand</option>
                      {brands.map((brand) => <option key={brand._id} value={brand._id}>{brand.name}</option>)}
                    </select>
                    {errors.brandId && <p className="text-red-500 text-xs mt-1">{errors.brandId}</p>}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-1 text-gray-700">Promo Code <span className="text-red-500">*</span></label>
                    <div className="relative">
                      <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        name="code"
                        value={formData.code}
                        onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                        className={`w-full pl-10 pr-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 uppercase transition-colors ${errors.code ? "border-red-500" : "border-gray-300"}`}
                        placeholder="SAVE20"
                      />
                    </div>
                    {errors.code && <p className="text-red-500 text-xs mt-1">{errors.code}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1 text-gray-700">Description</label>
                    <input
                      type="text"
                      name="description"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., 20% off on all products"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-1 text-gray-700">Discount Type</label>
                    <select
                      name="discountType"
                      value={formData.discountType}
                      onChange={(e) => setFormData({ ...formData, discountType: e.target.value as "percentage" | "fixed" })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="percentage">Percentage (%)</option>
                      <option value="fixed">Fixed Amount (₹)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1 text-gray-700">Discount Value <span className="text-red-500">*</span></label>
                    <div className="relative">
                       {formData.discountType === 'percentage' 
                         ? <Percent className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                         : <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                       }
                      <input
                        type="number"
                        name="discountValue"
                        min="0"
                        value={formData.discountValue}
                        onChange={(e) => setFormData({ ...formData, discountValue: parseFloat(e.target.value) || 0 })}
                        className={`w-full pl-10 pr-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${errors.discountValue ? "border-red-500" : "border-gray-300"}`}
                        placeholder={formData.discountType === "percentage" ? "20" : "100"}
                      />
                    </div>
                    {errors.discountValue && <p className="text-red-500 text-xs mt-1">{errors.discountValue}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-1 text-gray-700">Minimum Order Value (₹)</label>
                    <input
                      type="number"
                      name="minOrderValue"
                      min="0"
                      value={formData.minOrderValue}
                      onChange={(e) => setFormData({ ...formData, minOrderValue: parseFloat(e.target.value) || 0 })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="0 for no minimum"
                    />
                  </div>
                  {formData.discountType === "percentage" && (
                    <div>
                      <label className="block text-sm font-medium mb-1 text-gray-700">Max Discount (₹)</label>
                      <input
                        type="number"
                        name="maxDiscountAmount"
                        min="0"
                        value={formData.maxDiscountAmount}
                        onChange={(e) => setFormData({ ...formData, maxDiscountAmount: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Optional"
                      />
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-1 text-gray-700">Start Date</label>
                    <input
                      type="date"
                      name="startDate"
                      value={formData.startDate}
                      onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                      className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${errors.startDate ? "border-red-500" : "border-gray-300"}`}
                    />
                    {errors.startDate && <p className="text-red-500 text-xs mt-1">{errors.startDate}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1 text-gray-700">End Date</label>
                    <input
                      type="date"
                      name="endDate"
                      value={formData.endDate}
                      min={formData.startDate}
                      onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                      className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${errors.endDate ? "border-red-500" : "border-gray-300"}`}
                    />
                     {errors.endDate && <p className="text-red-500 text-xs mt-1">{errors.endDate}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-1 text-gray-700">Total Usage Limit</label>
                    <input
                      type="number"
                      name="usageLimit"
                      min="1"
                      value={formData.usageLimit}
                      onChange={(e) => setFormData({ ...formData, usageLimit: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Unlimited"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1 text-gray-700">Limit Per User</label>
                    <input
                      type="number"
                      name="perUserLimit"
                      min="1"
                      value={formData.perUserLimit}
                      onChange={(e) => setFormData({ ...formData, perUserLimit: parseInt(e.target.value) || 1 })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-sm font-medium text-gray-700">Active</span>
                  <Switch 
                    checked={formData.status === 'active'} 
                    onChange={(c) => setFormData(prev => ({...prev, status: c ? 'active' : 'inactive'}))} 
                  />
                </div>
              </form>

              <div className="flex justify-between items-center p-4 bg-gray-50 border-t border-gray-200 rounded-b-2xl">
                <div>
                  {mode === 'edit' && onDelete && (
                    <button 
                      type="button" 
                      onClick={handleDelete} 
                      disabled={loading}
                      className="px-4 py-2.5 text-red-600 hover:bg-red-50 hover:text-red-700 rounded-lg text-sm font-semibold transition-colors flex items-center gap-2 disabled:opacity-50"
                    >
                      <Trash2 className="w-4 h-4" />
                      Delete
                    </button>
                  )}
                </div>
                <div className="flex space-x-3">
                  <button type="button" onClick={onClose} className="px-5 py-2.5 border border-gray-300 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-400">
                    Cancel
                  </button>
                  <button type="submit" onClick={handleSubmit} disabled={loading} className="px-5 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
                    {loading ? "Saving..." : (mode === "create" ? "Create Promo" : "Save Changes")}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}