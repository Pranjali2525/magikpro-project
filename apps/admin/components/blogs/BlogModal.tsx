"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import { Blog } from "@/types/blog.types";
import { Brand } from "@/types/brand.types";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, Layout, Type, Image as ImageIcon, FileText, 
  Globe, Save, Loader2, ChevronLeft, ChevronRight, Building2, Upload
} from "lucide-react";

interface BlogModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => Promise<boolean>;
  blog?: Blog | null;
  brands: Brand[];
  mode: "create" | "edit";
  defaultBrandId?: string;
}

export default function BlogModal({ 
  isOpen, 
  onClose, 
  onSubmit, 
  blog, 
  brands,
  mode,
  defaultBrandId
}: BlogModalProps) {
  const [formData, setFormData] = useState({
    brandId: defaultBrandId || "",
    title: "",
    content: "",
    featuredImage: "",
    featuredImages: [] as string[],
    seo: {
      title: "",
      description: ""
    }
  });
  const [imagesText, setImagesText] = useState("");
  const [previewIndex, setPreviewIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [featuredImageFile, setFeaturedImageFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const uploadedImagePreview = useMemo(() => {
    if (featuredImageFile) return URL.createObjectURL(featuredImageFile);
    return null;
  }, [featuredImageFile]);

  useEffect(() => {
    return () => {
      if (featuredImageFile && uploadedImagePreview) URL.revokeObjectURL(uploadedImagePreview);
    };
  }, [featuredImageFile, uploadedImagePreview]);

  const normalizeImages = (imageUrls: string[]): string[] =>
    Array.from(new Set(imageUrls.map((img) => img.trim()).filter(Boolean)));

  // Populate form when editing
  useEffect(() => {
    if (blog && mode === "edit") {
      const initialImages = normalizeImages([
        ...(blog.featuredImages || []),
        blog.featuredImage || ""
      ]);

      setFormData({
        brandId: blog.brandId?._id || "",
        title: blog.title || "",
        content: blog.content || "",
        featuredImage: initialImages[0] || "",
        featuredImages: initialImages,
        seo: {
          title: blog.seo?.title || "",
          description: blog.seo?.description || ""
        }
      });
      setImagesText(initialImages.join("\n"));
    } else {
      setFormData({
        brandId: defaultBrandId || "",
        title: "",
        content: "",
        featuredImage: "",
        featuredImages: [],
        seo: {
          title: "",
          description: ""
        }
      });
      setImagesText("");
      setFeaturedImageFile(null);
    }
    setPreviewIndex(0);
    setErrors({});
  }, [blog, mode, isOpen, defaultBrandId]);

  const handleImagesTextChange = (value: string) => {
    setImagesText(value);
    const parsedImages = normalizeImages(value.split("\n"));
    setFormData((prev) => ({
      ...prev,
      featuredImages: parsedImages,
      featuredImage: parsedImages[0] || ""
    }));
    setPreviewIndex(0);
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.brandId) newErrors.brandId = "Brand is required";
    if (!formData.title.trim()) newErrors.title = "Title is required";
    if (!formData.content.trim()) newErrors.content = "Content is required";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setLoading(true);
    const normalizedImages = normalizeImages(formData.featuredImages);
    const payload = {
      ...formData,
      featuredImages: normalizedImages,
      featuredImage: normalizedImages[0] || ""
    };

    const success = await onSubmit({ ...payload, featuredImageFile });
    setLoading(false);
    
    if (success) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col"
        >
          {/* Header */}
          <div className="relative bg-linear-to-r from-blue-600 to-indigo-600 p-6 shrink-0">
            <div className="flex items-center justify-between text-white relative z-10">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/20 backdrop-blur-md rounded-lg">
                  <Layout className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-bold tracking-tight">
                  {mode === "create" ? "Create New Blog" : "Edit Blog"}
                </h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors backdrop-blur-md"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {/* Decorative background circle */}
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
          </div>

          {/* Form */}
          <div className="flex-1 overflow-y-auto p-6 sm:p-8 scrollbar-thin scrollbar-thumb-slate-200">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Brand Selection - Show in create mode or when no default brand */}
            {(mode === "create" && (!defaultBrandId || brands.length > 1)) && (
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">
                  Brand <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Building2 className="w-4 h-4" />
                  </div>
                <select
                  value={formData.brandId}
                  onChange={(e) => setFormData({ ...formData, brandId: e.target.value })}
                    className={`w-full pl-10 pr-4 py-2.5 bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all appearance-none ${
                      errors.brandId ? "border-red-500" : "border-slate-200"
                  }`}
                >
                  <option value="">Select Brand</option>
                  {brands.map((brand) => (
                    <option key={brand._id} value={brand._id}>
                      {brand.name}
                    </option>
                  ))}
                </select>
                </div>
                {errors.brandId && <p className="text-red-500 text-xs mt-1">{errors.brandId}</p>}
              </div>
            )}

            {/* Title */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">
                Blog Title <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Type className="w-4 h-4" />
                </div>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className={`w-full pl-10 pr-4 py-2.5 bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400 ${
                    errors.title ? "border-red-500" : "border-slate-200"
                }`}
                placeholder="e.g., 5 Benefits of Whey Protein"
              />
              </div>
              {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
            </div>

            {/* Featured Images */}
            <div className="bg-slate-50 rounded-xl border border-slate-200 p-5">
              <h3 className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-blue-500" />
                Media
              </h3>

              {/* File Upload */}
              <div
                onClick={() => fileInputRef.current?.click()}
                className="flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 bg-white p-6 text-center transition-colors hover:border-blue-500 hover:bg-blue-50 cursor-pointer mb-4"
              >
                <div className="rounded-full bg-slate-100 p-3 text-slate-500">
                  <Upload className="h-6 w-6" />
                </div>
                <div className="text-xs">
                  <span className="font-semibold text-blue-600">Click to upload</span> or drag and drop
                </div>
                <p className="text-[10px] text-slate-400">JPG, PNG, WebP (Max 5MB) — sets the primary blog image</p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/jpg,image/png,image/webp"
                  onChange={(e) => setFeaturedImageFile(e.target.files?.[0] || null)}
                  className="hidden"
                />
              </div>

              {featuredImageFile && (
                <div className="mb-4 flex items-center justify-between gap-2 rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-sm text-blue-700">
                  <span className="truncate flex-1 font-medium">{featuredImageFile.name}</span>
                  <button type="button" onClick={(e) => { e.stopPropagation(); setFeaturedImageFile(null); }} className="text-blue-400 hover:text-blue-700">
                    <X className="h-4 w-4" />
                  </button>
                </div>
              )}

              {uploadedImagePreview && (
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-black mb-4">
                  <div className="relative aspect-video w-full bg-slate-100 flex justify-center items-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={uploadedImagePreview} alt="Uploaded Preview" className="h-full max-w-full object-contain" />
                  </div>
                </div>
              )}

              <div className="border-t border-slate-200 pt-4">
                <label className="block text-xs font-medium text-slate-500 mb-1.5">
                  Or paste image URLs (one per line)
                </label>
                <textarea
                  rows={3}
                  value={imagesText}
                  onChange={(e) => handleImagesTextChange(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400 text-sm font-mono"
                  placeholder={`https://example.com/image-1.jpg\nhttps://example.com/image-2.jpg`}
                />
                <p className="text-xs text-slate-400 mt-1.5">The first URL will be the main featured image (if no file uploaded).</p>
              </div>

              {formData.featuredImages.length > 0 && (
                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-2 font-medium">
                    <span>Preview ({formData.featuredImages.length})</span>
                    <span className="bg-slate-200 px-2 py-0.5 rounded-full text-[10px]">
                      {previewIndex + 1} / {formData.featuredImages.length}
                    </span>
                  </div>

                  <div className="relative group rounded-xl overflow-hidden bg-slate-900 aspect-video ring-1 ring-slate-900/10 shadow-sm">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={formData.featuredImages[previewIndex]}
                      alt={`Preview ${previewIndex + 1}`}
                      className="w-full h-full object-contain"
                      onError={(e) => (e.currentTarget.style.display = "none")}
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                    {formData.featuredImages.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() => setPreviewIndex((prev) => (prev === 0 ? formData.featuredImages.length - 1 : prev - 1))}
                          className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/30 text-white p-1.5 backdrop-blur-md hover:bg-black/50 transition-colors opacity-0 group-hover:opacity-100"
                          aria-label="Previous image"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setPreviewIndex((prev) => (prev === formData.featuredImages.length - 1 ? 0 : prev + 1))}
                          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/30 text-white p-1.5 backdrop-blur-md hover:bg-black/50 transition-colors opacity-0 group-hover:opacity-100"
                          aria-label="Next image"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Content */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">
                Blog Content <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute top-3 left-3 pointer-events-none text-slate-400">
                  <FileText className="w-4 h-4" />
                </div>
              <textarea
                rows={12}
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  className={`w-full pl-10 pr-4 py-3 bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400 resize-y ${
                    errors.content ? "border-red-500" : "border-slate-200"
                }`}
                placeholder="Write your blog content here..."
              />
              </div>
              {errors.content && <p className="text-red-500 text-xs mt-1">{errors.content}</p>}
            </div>

            {/* SEO Information */}
            <div className="bg-slate-50 rounded-xl border border-slate-200 p-5">
              <h3 className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-2">
                <Globe className="w-4 h-4 text-green-500" />
                SEO Information
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1.5">
                    SEO Title
                  </label>
                  <input
                    type="text"
                    value={formData.seo.title}
                    onChange={(e) => setFormData({
                      ...formData,
                      seo: { ...formData.seo, title: e.target.value }
                    })}
                    className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400"
                    placeholder="SEO optimized title"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1.5">
                    SEO Description
                  </label>
                  <textarea
                    rows={3}
                    value={formData.seo.description}
                    onChange={(e) => setFormData({
                      ...formData,
                      seo: { ...formData.seo, description: e.target.value }
                    })}
                    className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400 resize-none"
                    placeholder="SEO meta description"
                  />
                </div>
              </div>
            </div>
          </form>
          </div>

          {/* Form Actions Footer */}
          <div className="p-6 border-t border-slate-100 bg-white/50 backdrop-blur-md flex justify-end gap-3 sticky bottom-0 z-10">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 border border-slate-200 rounded-xl text-slate-600 font-medium hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="px-8 py-2.5 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 disabled:opacity-70 transition-all shadow-lg shadow-blue-200 hover:shadow-blue-300 flex items-center gap-2"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                {loading ? (mode === "create" ? "Creating..." : "Updating...") : (mode === "create" ? "Create Blog" : "Update Blog")}
              </button>
            </div>
        </motion.div>
      </div>
    </div>
  );
}