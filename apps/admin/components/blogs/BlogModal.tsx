"use client";

import { useState, useEffect } from "react";
import { Blog } from "@/types/blog.types";
import { Brand } from "@/types/brand.types";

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

    const success = await onSubmit(payload);
    setLoading(false);
    
    if (success) {
      onClose();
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
              {mode === "create" ? "Create New Blog" : "Edit Blog"}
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
            {/* Brand Selection - Show in create mode or when no default brand */}
            {(mode === "create" && (!defaultBrandId || brands.length > 1)) && (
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
                Blog Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.title ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="e.g., 5 Benefits of Whey Protein"
              />
              {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
            </div>

            {/* Featured Images */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Blog Image URLs
              </label>
              <textarea
                rows={4}
                value={imagesText}
                onChange={(e) => handleImagesTextChange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder={`https://example.com/image-1.jpg\nhttps://example.com/image-2.jpg\nhttps://example.com/image-3.jpg`}
              />

              {formData.featuredImages.length > 0 && (
                <div className="mt-3 rounded-lg border border-gray-200 p-3">
                  <div className="mb-2 flex items-center justify-between text-xs text-gray-500">
                    <span>{formData.featuredImages.length} image(s) added</span>
                    <span>
                      {previewIndex + 1} / {formData.featuredImages.length}
                    </span>
                  </div>

                  <div className="relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={formData.featuredImages[previewIndex]}
                      alt={`Preview ${previewIndex + 1}`}
                      className="h-40 w-full rounded-lg border object-cover"
                      onError={(e) => (e.currentTarget.style.display = "none")}
                    />

                    {formData.featuredImages.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() => setPreviewIndex((prev) => (prev === 0 ? formData.featuredImages.length - 1 : prev - 1))}
                          className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-1.5 shadow hover:bg-white"
                          aria-label="Previous image"
                        >
                          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={() => setPreviewIndex((prev) => (prev === formData.featuredImages.length - 1 ? 0 : prev + 1))}
                          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-1.5 shadow hover:bg-white"
                          aria-label="Next image"
                        >
                          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </button>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Content */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Blog Content <span className="text-red-500">*</span>
              </label>
              <textarea
                rows={8}
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.content ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="Write your blog content here..."
              />
              {errors.content && <p className="text-red-500 text-xs mt-1">{errors.content}</p>}
            </div>

            {/* SEO Information */}
            <div className="border-t pt-4">
              <h3 className="text-lg font-medium mb-4">SEO Information</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    SEO Title
                  </label>
                  <input
                    type="text"
                    value={formData.seo.title}
                    onChange={(e) => setFormData({
                      ...formData,
                      seo: { ...formData.seo, title: e.target.value }
                    })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="SEO optimized title"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    SEO Description
                  </label>
                  <textarea
                    rows={2}
                    value={formData.seo.description}
                    onChange={(e) => setFormData({
                      ...formData,
                      seo: { ...formData.seo, description: e.target.value }
                    })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="SEO meta description"
                  />
                </div>
              </div>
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
                {loading ? (mode === "create" ? "Creating..." : "Updating...") : (mode === "create" ? "Create Blog" : "Update Blog")}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}