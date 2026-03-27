// components/banners/BannerModal.tsx
"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import { Banner } from "@/types/banner.types";
import { Brand } from "@/types/brand.types";
import { Upload, X, Image as ImageIcon } from "lucide-react";

interface BannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => Promise<boolean>;
  banner?: Banner | null;
  brands: Brand[];
  mode: "create" | "edit";
  defaultBrandId?: string;
}

export default function BannerModal({ 
  isOpen, 
  onClose, 
  onSubmit, 
  banner, 
  brands,
  mode,
  defaultBrandId
}: BannerModalProps) {
  const [formData, setFormData] = useState({
    brandId: defaultBrandId || "",
    title: "",
    subtitle: "",
    description: "",
    image: "",
    mobileImage: "",
    link: "",
    buttonText: "Shop Now",
    buttonColor: "#3B82F6",
    order: 0,
    active: true
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [mobileImagePreview, setMobileImagePreview] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [mobileImageFile, setMobileImageFile] = useState<File | null>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const mobileImageInputRef = useRef<HTMLInputElement>(null);

  const computedImagePreview = useMemo(() => {
    if (imageFile) return URL.createObjectURL(imageFile);
    return imagePreview || formData.image || null;
  }, [imageFile, imagePreview, formData.image]);

  const computedMobileImagePreview = useMemo(() => {
    if (mobileImageFile) return URL.createObjectURL(mobileImageFile);
    return mobileImagePreview || formData.mobileImage || null;
  }, [mobileImageFile, mobileImagePreview, formData.mobileImage]);

  useEffect(() => {
    return () => {
      if (imageFile && computedImagePreview?.startsWith("blob:")) URL.revokeObjectURL(computedImagePreview);
      if (mobileImageFile && computedMobileImagePreview?.startsWith("blob:")) URL.revokeObjectURL(computedMobileImagePreview);
    };
  }, [imageFile, mobileImageFile, computedImagePreview, computedMobileImagePreview]);

  useEffect(() => {
    if (banner && mode === "edit") {
      setFormData({
        brandId: (banner as any)?.brandId?._id || banner?.brandId || "",
        title: banner.title || "",
        subtitle: banner.subtitle || "",
        description: banner.description || "",
        image: banner.image || "",
        mobileImage: banner.mobileImage || "",
        link: banner.link || "",
        buttonText: banner.buttonText || "Shop Now",
        buttonColor: banner.buttonColor || "#3B82F6",
        order: banner.order ?? 0,
        active: banner.active
      });
      setImagePreview(banner.image || null);
      setMobileImagePreview(banner.mobileImage || null);
      setImageFile(null);
      setMobileImageFile(null);
    } else {
      setFormData({
        brandId: defaultBrandId || "",
        title: "",
        subtitle: "",
        description: "",
        image: "",
        mobileImage: "",
        link: "",
        buttonText: "Shop Now",
        buttonColor: "#3B82F6",
        order: 0,
        active: true
      });
      setImagePreview(null);
      setMobileImagePreview(null);
      setImageFile(null);
      setMobileImageFile(null);
    }
    setErrors({});
  }, [banner, mode, isOpen, defaultBrandId]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.brandId) newErrors.brandId = "Brand is required";
    if (!formData.title.trim()) newErrors.title = "Title is required";
    if (!formData.image.trim() && !imageFile) newErrors.image = "Image URL or File is required";
    
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleImageUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const url = e.target.value;
    setFormData({ ...formData, image: url });
    setImagePreview(url);
  };

  const handleMobileImageUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const url = e.target.value;
    setFormData({ ...formData, mobileImage: url });
    setMobileImagePreview(url);
  };

 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  e.stopPropagation();
  
  // console.log("Submit clicked", formData);
  
  if (!validateForm()) {
    alert("Please fill all required fields");
    return;
  }
  
  setLoading(true);
  
  try {
    const finalData = { ...formData, imageFile, mobileImageFile };
    const result = await onSubmit(finalData);
    console.log("Submit result:", result);
    
    if (result === true) {
      onClose();
    } else {
      alert("Failed to save banner");
    }
  } catch (error) {
    console.error("Submit error:", error);
    alert("An error occurred");
  } finally {
    setLoading(false);
  }
};

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 bg-opacity-50 transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="sticky top-0 bg-white flex items-center justify-between p-4 border-b z-10">
            <h2 className="text-xl font-semibold text-gray-800">
              {mode === "create" ? "Create New Banner" : "Edit Banner"}
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Brand Selection */}
            {mode === "create" && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Brand <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.brandId}
                  onChange={(e) => setFormData({ ...formData, brandId: e.target.value })}
                  className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.brandId ? "border-red-500" : "border-gray-300"
                  }`}
                >
                  <option value="">Select Brand</option>
                  {brands.map((brand) => (
                    <option key={brand._id} value={brand._id}>
                      {brand.name}
                    </option>
                  ))}
                </select>
                {errors.brandId && <p className="text-red-500 text-xs mt-1">{errors.brandId}</p>}
              </div>
            )}

            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Banner Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.title ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="e.g., Summer Sale 2024"
              />
              {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
            </div>

            {/* Subtitle */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Subtitle (Optional)
              </label>
              <input
                type="text"
                value={formData.subtitle}
                onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., Up to 50% off"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description (Optional)
              </label>
              <textarea
                rows={2}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Brief description for the banner..."
              />
            </div>

            {/* Images */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Desktop Image */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4">
                <label className="block text-sm font-semibold text-slate-700 mb-3">
                  Desktop Image <span className="text-red-500">*</span>
                </label>
                
                <div 
                  onClick={() => imageInputRef.current?.click()}
                  className="flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 bg-white p-6 text-center transition-colors hover:border-violet-500 hover:bg-violet-50 cursor-pointer mb-4"
                >
                  <div className="rounded-full bg-slate-100 p-3 text-slate-500">
                    <Upload className="h-6 w-6" />
                  </div>
                  <div className="text-xs">
                    <span className="font-semibold text-violet-600">Click to upload</span> or drag and drop
                  </div>
                  <p className="text-[10px] text-slate-400">JPG, PNG, WebP (Max 5MB)</p>
                  <input
                    ref={imageInputRef}
                    type="file"
                    accept="image/jpeg,image/jpg,image/png,image/webp"
                    onChange={(e) => {
                      const file = e.target.files?.[0] || null;
                      setImageFile(file);
                      if (file) setErrors(prev => ({ ...prev, image: "" }));
                    }}
                    className="hidden"
                  />
                </div>

                <div className="mb-4">
                  <p className="mb-2 text-xs font-medium text-slate-500 uppercase tracking-wider">Or External URL</p>
                  <input
                    type="url"
                    value={formData.image}
                    onChange={handleImageUrlChange}
                    className={`w-full rounded-xl border px-4 py-2 text-sm outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all placeholder:text-slate-400 ${
                      errors.image ? "border-red-500" : "border-slate-200"
                    }`}
                    placeholder="https://example.com/desktop-banner.jpg"
                  />
                  {errors.image && <p className="text-red-500 text-xs mt-1">{errors.image}</p>}
                </div>

                {imageFile && (
                  <div className="mb-4 flex items-center justify-between gap-2 rounded-lg border border-violet-100 bg-violet-50 px-3 py-2 text-sm text-violet-700">
                    <span className="truncate flex-1 font-medium">{imageFile.name}</span>
                    <button type="button" onClick={(e) => { e.stopPropagation(); setImageFile(null); }} className="text-violet-400 hover:text-violet-700">
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                )}

                {computedImagePreview && (
                  <div className="overflow-hidden rounded-xl border border-slate-200 bg-black mt-2">
                    <div className="relative aspect-video w-full bg-slate-100 flex justify-center items-center">
                      <img 
                        src={computedImagePreview} 
                        alt="Desktop Preview" 
                        className="h-full max-w-full object-contain"
                        onError={(e) => (e.currentTarget.style.display = 'none')}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Mobile Image */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4">
                <label className="block text-sm font-semibold text-slate-700 mb-3">
                  Mobile Image (Optional)
                </label>
                
                <div 
                  onClick={() => mobileImageInputRef.current?.click()}
                  className="flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 bg-white p-6 text-center transition-colors hover:border-violet-500 hover:bg-violet-50 cursor-pointer mb-4"
                >
                  <div className="rounded-full bg-slate-100 p-3 text-slate-500">
                    <Upload className="h-6 w-6" />
                  </div>
                  <div className="text-xs">
                    <span className="font-semibold text-violet-600">Click to upload</span> or drag and drop
                  </div>
                  <p className="text-[10px] text-slate-400">JPG, PNG, WebP (Max 5MB)</p>
                  <input
                    ref={mobileImageInputRef}
                    type="file"
                    accept="image/jpeg,image/jpg,image/png,image/webp"
                    onChange={(e) => {
                      const file = e.target.files?.[0] || null;
                      setMobileImageFile(file);
                    }}
                    className="hidden"
                  />
                </div>

                <div className="mb-4">
                  <p className="mb-2 text-xs font-medium text-slate-500 uppercase tracking-wider">Or External URL</p>
                  <input
                    type="url"
                    value={formData.mobileImage}
                    onChange={handleMobileImageUrlChange}
                    className="w-full rounded-xl border border-slate-200 px-4 py-2 text-sm outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all placeholder:text-slate-400"
                    placeholder="https://example.com/mobile-banner.jpg"
                  />
                </div>

                {mobileImageFile && (
                  <div className="mb-4 flex items-center justify-between gap-2 rounded-lg border border-violet-100 bg-violet-50 px-3 py-2 text-sm text-violet-700">
                    <span className="truncate flex-1 font-medium">{mobileImageFile.name}</span>
                    <button type="button" onClick={(e) => { e.stopPropagation(); setMobileImageFile(null); }} className="text-violet-400 hover:text-violet-700">
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                )}

                {computedMobileImagePreview && (
                  <div className="overflow-hidden rounded-xl border border-slate-200 bg-black mt-2">
                    <div className="relative aspect-[9/16] w-full max-h-32 bg-slate-100 flex justify-center items-center">
                      <img 
                        src={computedMobileImagePreview} 
                        alt="Mobile Preview" 
                        className="h-full max-w-full object-contain"
                        onError={(e) => (e.currentTarget.style.display = 'none')}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Link & Button */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Link URL (Optional)
                </label>
                <input
                  type="url"
                  value={formData.link}
                  onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="/products/summer-sale"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Button Text
                </label>
                <input
                  type="text"
                  value={formData.buttonText}
                  onChange={(e) => setFormData({ ...formData, buttonText: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Shop Now"
                />
              </div>
            </div>

            {/* Button Color & Order */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Button Color
                </label>
                <div className="flex items-center space-x-2">
                  <input
                    type="color"
                    value={formData.buttonColor}
                    onChange={(e) => setFormData({ ...formData, buttonColor: e.target.value })}
                    className="w-10 h-10 border border-gray-300 rounded"
                  />
                  <input
                    type="text"
                    value={formData.buttonColor}
                    onChange={(e) => setFormData({ ...formData, buttonColor: e.target.value })}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="#3B82F6"
                  />
                </div>
              </div>

              {/* <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Display Order
                </label>
                <input
                  type="number"
                  min="0"
                  value={formData.order ?? 0}
                  onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="0"
                />
                <p className="text-xs text-gray-500 mt-1">Lower numbers appear first</p>
              </div> */}
            </div>

            {/* Active Status */}
            <div className="flex items-center">
              <input
                type="checkbox"
                id="active"
                checked={formData.active}
                onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="active" className="ml-2 block text-sm text-gray-900">
                Active (visible on website)
              </label>
            </div>

            {/* Form Actions */}
            <div className="flex justify-end space-x-3 pt-4 border-t">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border rounded-lg text-gray-700 hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
              >
                {loading ? (mode === "create" ? "Creating..." : "Updating...") : (mode === "create" ? "Create Banner" : "Update Banner")}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}