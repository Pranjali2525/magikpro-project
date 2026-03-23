// components/promos/AnnouncementModal.tsx
"use client";

import { useState, useEffect } from "react";
import { Announcement } from "@/types/promo.types";
import { Brand } from "@/types/brand.types";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, 
  Calendar, 
  Link as LinkIcon, 
  Type, 
  Palette, 
  Layout, 
  Eye, 
  Megaphone, 
  Loader2,
  Check
} from "lucide-react";

interface AnnouncementModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => Promise<boolean>;
  announcement?: Announcement | null;
  brands: Brand[];
  mode: "create" | "edit";
  defaultBrandId?: string;
}

export default function AnnouncementModal({ 
  isOpen, onClose, onSubmit, announcement, brands, mode, defaultBrandId 
}: AnnouncementModalProps) {
  const [formData, setFormData] = useState({
    brandId: defaultBrandId || "",
    message: "",
    link: "",
    backgroundColor: "#3B82F6",
    textColor: "#FFFFFF",
    displayOrder: 0,
    isActive: true,
    isMarquee: true,
    startDate: "",
    endDate: ""
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (announcement && mode === "edit") {
      setFormData({
        brandId: announcement.brandId?._id || "",
        message: announcement.message || "",
        link: announcement.link || "",
        backgroundColor: announcement.backgroundColor || "#3B82F6",
        textColor: announcement.textColor || "#FFFFFF",
        displayOrder: announcement.displayOrder || 0,
        isActive: announcement.isActive,
        isMarquee: announcement.isMarquee,
        startDate: announcement.startDate ? new Date(announcement.startDate).toISOString().split('T')[0] : "",
        endDate: announcement.endDate ? new Date(announcement.endDate).toISOString().split('T')[0] : ""
      });
    } else if (isOpen) {
      setFormData({
        brandId: defaultBrandId || "",
        message: "",
        link: "",
        backgroundColor: "#3B82F6",
        textColor: "#FFFFFF",
        displayOrder: 0,
        isActive: true,
        isMarquee: true,
        startDate: "",
        endDate: ""
      });
    }
    setErrors({});
  }, [announcement, mode, isOpen, defaultBrandId]); // isOpen dependency ensures reset on open

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.brandId) newErrors.brandId = "Brand is required";
    if (!formData.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    
    setLoading(true);
    const submitData = {
      ...formData,
      startDate: formData.startDate ? new Date(formData.startDate).toISOString() : undefined,
      endDate: formData.endDate ? new Date(formData.endDate).toISOString() : undefined
    };
    
    const success = await onSubmit(submitData);
    setLoading(false);
    if (success) onClose();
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
            className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl flex flex-col max-h-[90vh]"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                  <Megaphone className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-bold text-slate-800">
                  {mode === "create" ? "New Announcement" : "Edit Announcement"}
                </h2>
              </div>
              <button 
                onClick={onClose}
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              {/* Preview Section */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                  <Eye className="w-4 h-4 text-blue-500" />
                  Live Preview
                </div>
                <div className="p-1 border border-slate-200 rounded-lg bg-slate-50/50">
                  <div 
                    className="w-full py-3 px-6 rounded-md flex items-center justify-center text-sm font-medium transition-all duration-300 shadow-sm"
                    style={{ backgroundColor: formData.backgroundColor, color: formData.textColor }}
                  >
                    {formData.message || "Your announcement message will appear here"}
                  </div>
                </div>
              </div>

              <form id="announcement-form" onSubmit={handleSubmit} className="space-y-6">
                {/* Basic Info */}
                <div className="grid gap-5">
                   {/* Brand Select */}
                   {mode === "create" && (
                     <div className="space-y-1.5">
                        <label className="text-sm font-semibold text-slate-700">Brand <span className="text-red-500">*</span></label>
                        <select
                          value={formData.brandId}
                          onChange={(e) => setFormData({ ...formData, brandId: e.target.value })}
                          className={`w-full px-4 py-2.5 border rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/50 ${errors.brandId ? 'border-red-500' : 'border-slate-200'}`}
                        >
                          <option value="">Select a brand</option>
                          {brands.map(b => <option key={b._id} value={b._id}>{b.name}</option>)}
                        </select>
                        {errors.brandId && <p className="text-red-500 text-xs mt-1">{errors.brandId}</p>}
                     </div>
                   )}

                   {/* Message */}
                   <div className="space-y-1.5">
                      <label className="text-sm font-semibold text-slate-700">Message <span className="text-red-500">*</span></label>
                      <div className="relative">
                        <div className="absolute top-3 left-3 text-slate-400">
                          <Type className="w-5 h-5" />
                        </div>
                        <textarea
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          rows={2}
                          className={`w-full pl-10 pr-4 py-2.5 border rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/50 resize-none ${errors.message ? 'border-red-500' : 'border-slate-200'}`}
                          placeholder="e.g., 🎉 Festive Sale! Use code FESTIVE25"
                        />
                      </div>
                      {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                   </div>

                   {/* Link */}
                   <div className="space-y-1.5">
                      <label className="text-sm font-semibold text-slate-700">Link URL <span className="text-slate-400 font-normal">(Optional)</span></label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                          <LinkIcon className="w-5 h-5" />
                        </div>
                        <input
                          type="url"
                          value={formData.link}
                          onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                          className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/50"
                          placeholder="/collections/sale"
                        />
                      </div>
                   </div>
                </div>

                {/* Appearance */}
                <div className="p-5 bg-slate-50 rounded-xl border border-slate-100 space-y-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                    <Palette className="w-4 h-4 text-purple-500" />
                    Appearance
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-slate-600">Background Color</label>
                      <div className="flex items-center gap-2">
                        <div className="h-10 w-10 rounded-lg shadow-sm border border-slate-200 overflow-hidden shrink-0">
                          <input
                            type="color"
                            value={formData.backgroundColor}
                            onChange={(e) => setFormData({ ...formData, backgroundColor: e.target.value })}
                            className="h-full w-full opacity-0 cursor-pointer"
                            style={{ backgroundColor: formData.backgroundColor }}
                          />
                        </div>
                        <input 
                          type="text" 
                          value={formData.backgroundColor}
                          onChange={(e) => setFormData({ ...formData, backgroundColor: e.target.value })}
                          className="flex-1 px-3 py-2 border border-slate-200 rounded-lg text-sm font-mono uppercase bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-slate-600">Text Color</label>
                      <div className="flex items-center gap-2">
                        <div className="h-10 w-10 rounded-lg shadow-sm border border-slate-200 overflow-hidden shrink-0">
                          <input
                            type="color"
                            value={formData.textColor}
                            onChange={(e) => setFormData({ ...formData, textColor: e.target.value })}
                            className="h-full w-full opacity-0 cursor-pointer"
                            style={{ backgroundColor: formData.textColor }}
                          />
                        </div>
                        <input 
                          type="text" 
                          value={formData.textColor}
                          onChange={(e) => setFormData({ ...formData, textColor: e.target.value })}
                          className="flex-1 px-3 py-2 border border-slate-200 rounded-lg text-sm font-mono uppercase bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pt-2">
                    <button
                      type="button"
                      role="switch"
                      aria-checked={formData.isMarquee}
                      onClick={() => setFormData({ ...formData, isMarquee: !formData.isMarquee })}
                      className={`${
                        formData.isMarquee ? 'bg-blue-600' : 'bg-slate-200'
                      } relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2`}
                    >
                      <span
                        aria-hidden="true"
                        className={`${
                          formData.isMarquee ? 'translate-x-5' : 'translate-x-0'
                        } pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out`}
                      />
                    </button>
                    <span className="text-sm font-medium text-slate-700">Enable Marquee Effect (Sliding Text)</span>
                  </div>
                </div>

                {/* Scheduling */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-slate-700">Start Date</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                        <Calendar className="w-4 h-4" />
                      </div>
                      <input
                        type="date"
                        value={formData.startDate}
                        onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                        className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/50"
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-slate-700">End Date</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                        <Calendar className="w-4 h-4" />
                      </div>
                      <input
                        type="date"
                        value={formData.endDate}
                        onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                        className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/50"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                   <div className="space-y-1.5 w-1/3">
                      <label className="text-sm font-semibold text-slate-700">Priority</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                          <Layout className="w-4 h-4" />
                        </div>
                        <input
                          type="number"
                          min="0"
                          value={formData.displayOrder}
                          onChange={(e) => setFormData({ ...formData, displayOrder: parseInt(e.target.value) })}
                          className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/50"
                        />
                      </div>
                   </div>

                   <div className="flex items-center gap-3">
                      <span className="text-sm font-semibold text-slate-700">Active Status</span>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={formData.isActive}
                        onClick={() => setFormData({ ...formData, isActive: !formData.isActive })}
                        className={`${
                          formData.isActive ? 'bg-green-500' : 'bg-slate-200'
                        } relative inline-flex h-7 w-12 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2`}
                      >
                        <span
                          aria-hidden="true"
                          className={`${
                            formData.isActive ? 'translate-x-5' : 'translate-x-0'
                          } pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out flex items-center justify-center`}
                        >
                          {formData.isActive && <Check className="w-3.5 h-3.5 text-green-600" />}
                        </span>
                      </button>
                   </div>
                </div>
              </form>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-end gap-3 rounded-b-2xl">
              <button 
                type="button" 
                onClick={onClose} 
                className="px-5 py-2.5 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-white hover:text-slate-800 transition-all"
              >
                Cancel
              </button>
              <button 
                onClick={handleSubmit} 
                disabled={loading} 
                className="px-6 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 disabled:opacity-70 disabled:cursor-not-allowed transition-all shadow-lg shadow-blue-200 hover:shadow-blue-300 flex items-center gap-2"
              >
                {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                {mode === "create" ? "Create Announcement" : "Save Changes"}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}