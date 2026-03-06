// components/promos/AnnouncementModal.tsx
"use client";

import { useState, useEffect } from "react";
import { Announcement } from "@/types/promo.types";
import { Brand } from "@/types/brand.types";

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
    } else {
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
  }, [announcement, mode, isOpen, defaultBrandId]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.brandId) newErrors.brandId = "Brand is required";
    if (!formData.message.trim()) newErrors.message = "Message is required";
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

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="fixed inset-0 bg-black/40 bg-opacity-50" onClick={onClose} />
      
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-white rounded-lg shadow-xl w-full max-w-lg">
          <div className="flex items-center justify-between p-4 border-b">
            <h2 className="text-xl font-semibold">
              {mode === "create" ? "Create Announcement" : "Edit Announcement"}
            </h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">✕</button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {mode === "create" && (
              <div>
                <label className="block text-sm font-medium mb-1">Brand *</label>
                <select
                  value={formData.brandId}
                  onChange={(e) => setFormData({ ...formData, brandId: e.target.value })}
                  className={`w-full px-3 py-2 border rounded-lg ${errors.brandId ? 'border-red-500' : ''}`}
                >
                  <option value="">Select Brand</option>
                  {brands.map(b => <option key={b._id} value={b._id}>{b.name}</option>)}
                </select>
                {errors.brandId && <p className="text-red-500 text-xs mt-1">{errors.brandId}</p>}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium mb-1">Message *</label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={2}
                className={`w-full px-3 py-2 border rounded-lg ${errors.message ? 'border-red-500' : ''}`}
                placeholder="🎉 Festive Sale! Use code FESTIVE25"
              />
              {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Link URL (Optional)</label>
              <input
                type="url"
                value={formData.link}
                onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
                placeholder="/collections/sale"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Background Color</label>
                <input
                  type="color"
                  value={formData.backgroundColor}
                  onChange={(e) => setFormData({ ...formData, backgroundColor: e.target.value })}
                  className="w-full h-10 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Text Color</label>
                <input
                  type="color"
                  value={formData.textColor}
                  onChange={(e) => setFormData({ ...formData, textColor: e.target.value })}
                  className="w-full h-10 border rounded-lg"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Start Date</label>
                <input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">End Date</label>
                <input
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Display Order</label>
                <input
                  type="number"
                  min="0"
                  value={formData.displayOrder}
                  onChange={(e) => setFormData({ ...formData, displayOrder: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>
              <div className="flex items-center space-x-4 pt-7">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.isMarquee}
                    onChange={(e) => setFormData({ ...formData, isMarquee: e.target.checked })}
                    className="h-4 w-4 text-blue-600 rounded"
                  />
                  <span className="ml-2 text-sm">Marquee (Sliding)</span>
                </label>
              </div>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="isActive"
                checked={formData.isActive}
                onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                className="h-4 w-4 text-blue-600 rounded"
              />
              <label htmlFor="isActive" className="ml-2 text-sm">Active</label>
            </div>

            <div className="flex justify-end space-x-3 pt-4">
              <button type="button" onClick={onClose} className="px-4 py-2 border rounded-lg">Cancel</button>
              <button type="submit" disabled={loading} className="px-6 py-2 bg-blue-600 text-white rounded-lg disabled:opacity-50">
                {loading ? "Saving..." : (mode === "create" ? "Create" : "Update")}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}