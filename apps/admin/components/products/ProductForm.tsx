"use client";

import { useState } from "react";
import { Brand, Category } from "@/types/product.types";
import { useRouter } from "next/navigation";

interface ProductFormProps {
  brands: Brand[];
  categories: Category[];
  initialData?: any;
  onBrandChange: (brandId: string) => void;
  onSubmit: (data: any) => void;
  loading?: boolean;
  isEdit?: boolean;
}

export default function ProductForm({
  brands,
  categories,
  initialData,
  onBrandChange,
  onSubmit,
  loading = false,
  isEdit = false,
}: ProductFormProps) {
  const router = useRouter();
  const [files, setFiles] = useState<FileList | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);



  const [formData, setFormData] = useState({
    brandId: initialData?.brandId?._id || "",
    name: initialData?.name || "",
    description: initialData?.description || "",
    categoryId: initialData?.categoryId?._id || "",
    price: initialData?.price || "",
    originalPrice: initialData?.originalPrice || "",
    stock: initialData?.stock || "",
    images: initialData?.images?.join("\n") || "",
    hoverImageIndex: initialData?.hoverImageIndex?.toString() || "",
    ingredients: initialData?.ingredients?.join("\n") || "",
    benefits: initialData?.benefits?.join("\n") || "",
    usageInstructions: initialData?.usageInstructions || "",
    nutrition: {
      calories: initialData?.nutrition?.calories || "",
      protein: initialData?.nutrition?.protein || "",
      fat: initialData?.nutrition?.fat || "",
      carbs: initialData?.nutrition?.carbs || "",
    },
    seo: {
      title: initialData?.seo?.title || "",
      description: initialData?.seo?.description || "",
      keywords: initialData?.seo?.keywords?.join(", ") || "",
    },
  });

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const droppedFiles = e.dataTransfer.files;
    if (droppedFiles && droppedFiles.length > 0) {
      setFiles(droppedFiles);
    }
  };

  const handleBrandChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const brandId = e.target.value;
    setFormData({ ...formData, brandId, categoryId: "" });
    onBrandChange(brandId);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const parsedPrice = Number(formData.price);
    const normalizedPrice =
      Number.isFinite(parsedPrice) && parsedPrice >= 0
        ? Math.round(parsedPrice)
        : 0;

    const parsedOriginalPrice = Number(formData.originalPrice);
    const normalizedOriginalPrice =
      formData.originalPrice === ""
        ? undefined
        : Number.isFinite(parsedOriginalPrice) && parsedOriginalPrice >= 0
          ? Math.round(parsedOriginalPrice)
          : undefined;

    const parsedHoverImageIndex = Number(formData.hoverImageIndex);
    const hoverImageIndex =
      formData.hoverImageIndex === ""
        ? undefined
        : Number.isInteger(parsedHoverImageIndex) && parsedHoverImageIndex >= 1
          ? parsedHoverImageIndex
          : undefined;

    // ✅ Prepare clean data
    const submitData = {
      ...formData,
      categoryId: formData.categoryId || undefined,
      price: normalizedPrice,
      originalPrice: normalizedOriginalPrice,
      stock: parseInt(formData.stock as string),
      images: formData.images.split("\n").filter((img: any) => img.trim()),
      hoverImageIndex,
      ingredients: formData.ingredients
        .split("\n")
        .filter((item: any) => item.trim()),
      benefits: formData.benefits
        .split("\n")
        .filter((item: any) => item.trim()),
      usageInstructions: formData.usageInstructions,
      seo: {
        ...formData.seo,
        keywords: formData.seo.keywords
          .split(",")
          .map((k: any) => k.trim()),
      },
    };

    // ============================
    // 🔥 MAIN FIX: FormData use
    // ============================

    const form = new FormData();

    form.append("brandId", submitData.brandId);
    form.append("name", submitData.name);
    form.append("description", submitData.description);
    form.append("price", String(submitData.price));
    form.append("stock", String(submitData.stock));

    if (submitData.categoryId) {
      form.append("categoryId", submitData.categoryId);
    }

    if (submitData.originalPrice !== undefined) {
      form.append("originalPrice", String(submitData.originalPrice));
    }

    if (submitData.hoverImageIndex !== undefined) {
      form.append("hoverImageIndex", String(submitData.hoverImageIndex));
    }


    form.append("ingredients", JSON.stringify(submitData.ingredients));
    form.append("benefits", JSON.stringify(submitData.benefits));
    form.append("nutrition", JSON.stringify(submitData.nutrition));
    form.append("seo", JSON.stringify(submitData.seo));


    submitData.images.forEach((img: string) => {
      form.append("images", img);
    });


    if (files) {
      Array.from(files).forEach((file) => {
        form.append("images", file);
      });
    }


    onSubmit(form);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-lg shadow p-6 space-y-6"
    >
      <div>
        <h2 className="text-lg font-semibold mb-4">Basic Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Website/Brand Dropdown */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Website <span className="text-red-500">*</span>
            </label>
            <select
              required
              value={formData.brandId}
              onChange={handleBrandChange}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Website</option>
              {brands.map((brand) => (
                <option key={brand._id} value={brand._id}>
                  {brand.name}
                </option>
              ))}
            </select>
          </div>

          {/* Category Dropdown */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category
            </label>
            <select
              value={formData.categoryId}
              onChange={(e) =>
                setFormData({ ...formData, categoryId: e.target.value })
              }
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              disabled={!formData.brandId}
            >
              <option value="">Select Category</option>
              {categories.map((category) => (
                <option key={category._id} value={category._id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          {/* Product Name */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Product Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., Whey Protein Powder"
            />
          </div>

          {/* Description */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              required
              rows={4}
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Product description..."
            />
          </div>

          {/* Price and Stock */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Price (₹) <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              required
              min="0"
              step="1"
              value={formData.price}
              onChange={(e) =>
                setFormData({ ...formData, price: e.target.value })
              }
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="2499"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Original Price (₹)
            </label>
            <input
              type="number"
              min="0"
              step="1"
              value={formData.originalPrice}
              onChange={(e) =>
                setFormData({ ...formData, originalPrice: e.target.value })
              }
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="450"
            />
            <p className="text-xs text-gray-500 mt-1">
              Used as cut-line price on product card.
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Stock <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              required
              min="0"
              value={formData.stock}
              onChange={(e) =>
                setFormData({ ...formData, stock: e.target.value })
              }
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="100"
            />
          </div>
        </div>
      </div>


      {/* Images */}
      {/* Images */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Images</h2>

        {/* URL Input */}
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Image URLs (one per line)
        </label>
        <textarea
          rows={3}
          value={formData.images}
          onChange={(e) => setFormData({ ...formData, images: e.target.value })}
          className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="https://example.com/image1.jpg&#10;https://example.com/image2.jpg"
        />

        {/* Upload Box */}
        <div
          className={`mt-4 border-2 border-dashed rounded-lg p-6 text-center transition ${isDragging ? "border-blue-500 bg-blue-50" : "border-gray-300"
            }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <input
            type="file"
            multiple
            id="fileUpload"
            className="hidden"
            onChange={(e) => setFiles(e.target.files)}
          />

          <label htmlFor="fileUpload" className="cursor-pointer">
            <div className="flex flex-col items-center space-y-2">
              <div className="text-4xl">📤</div>
              <p className="text-gray-600 font-medium">
                {isDragging ? "Drop files here..." : "Click to upload or drag & drop"}
              </p>
              <p className="text-xs text-gray-400">
                PNG, JPG (multiple allowed)
              </p>
            </div>
          </label>
        </div>

        {/* Preview Images */}
        {files && files.length > 0 && (
          <div className="grid grid-cols-3 md:grid-cols-5 gap-3 mt-4">
            {Array.from(files).map((file, index) => (
              <div key={index} className="relative group">
                <img
                  src={URL.createObjectURL(file)}
                  alt="preview"
                  onClick={() => setPreviewImage(URL.createObjectURL(file))}
                  className="w-full h-24 object-cover rounded-lg border cursor-pointer hover:scale-105 transition"
                />

                {/* Remove Button */}
                <button
                  type="button"
                  onClick={() => {
                    const newFiles = Array.from(files).filter((_, i) => i !== index);
                    setFiles(new DataTransfer().files);
                    const dt = new DataTransfer();
                    newFiles.forEach((f) => dt.items.add(f));
                    setFiles(dt.files);
                  }}
                  className="absolute top-1 right-1 bg-red-500 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
      {/* Ingredients & Benefits */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <h2 className="text-lg font-semibold mb-4">Ingredients</h2>
          <textarea
            rows={5}
            value={formData.ingredients}
            onChange={(e) =>
              setFormData({ ...formData, ingredients: e.target.value })
            }
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Whey Protein Isolate&#10;Natural Flavors&#10;Stevia"
          />
          <p className="text-xs text-gray-500 mt-1">One ingredient per line</p>
        </div>

        <div>
          <h2 className="text-lg font-semibold mb-4">Benefits</h2>
          <textarea
            rows={5}
            value={formData.benefits}
            onChange={(e) =>
              setFormData({ ...formData, benefits: e.target.value })
            }
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Builds muscle&#10;Improves recovery&#10;Boosts immunity"
          />
          <p className="text-xs text-gray-500 mt-1">One benefit per line</p>
        </div>
        <div className="md:col-span-2">
          <h2 className="text-lg font-semibold mb-4">Usage Instructions</h2>
          <textarea
            rows={4}
            value={formData.usageInstructions}
            onChange={(e) =>
              setFormData({ ...formData, usageInstructions: e.target.value })
            }
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="How to use this product&#10;e.g., Mix one scoop with 200ml water, consume post-workout"
          />
        </div>
      </div>

      {/* Nutrition Information */}
      <div>
        <h2 className="text-lg font-semibold mb-4">
          Nutrition Information (per serving)
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Calories
            </label>
            <input
              type="text"
              value={formData.nutrition.calories}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  nutrition: {
                    ...formData.nutrition,
                    calories: e.target.value,
                  },
                })
              }
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="120"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Protein
            </label>
            <input
              type="text"
              value={formData.nutrition.protein}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  nutrition: { ...formData.nutrition, protein: e.target.value },
                })
              }
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="24g"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Fat
            </label>
            <input
              type="text"
              value={formData.nutrition.fat}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  nutrition: { ...formData.nutrition, fat: e.target.value },
                })
              }
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="1.5g"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Carbs
            </label>
            <input
              type="text"
              value={formData.nutrition.carbs}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  nutrition: { ...formData.nutrition, carbs: e.target.value },
                })
              }
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="3g"
            />
          </div>
        </div>
      </div>

      {/* SEO Information */}
      <div>
        <h2 className="text-lg font-semibold mb-4">SEO Information</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              SEO Title
            </label>
            <input
              type="text"
              value={formData.seo.title}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  seo: { ...formData.seo, title: e.target.value },
                })
              }
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Premium Whey Protein - MagikPro"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              SEO Description
            </label>
            <textarea
              rows={2}
              value={formData.seo.description}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  seo: { ...formData.seo, description: e.target.value },
                })
              }
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="High-quality whey protein for muscle growth..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              SEO Keywords
            </label>
            <input
              type="text"
              value={formData.seo.keywords}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  seo: { ...formData.seo, keywords: e.target.value },
                })
              }
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="whey protein, muscle building, protein powder"
            />
            <p className="text-xs text-gray-500 mt-1">
              Comma separated keywords
            </p>
          </div>
        </div>
      </div>

      {previewImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50"
          onClick={() => setPreviewImage(null)}
        >
          <div className="relative">
            <img
              src={previewImage}
              alt="preview"
              className="max-h-[80vh] max-w-[90vw] rounded-lg shadow-lg"
            />

            {/* Close button */}
            <button
              type="button"
              onClick={() => setPreviewImage(null)}
              className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* Form Actions */}
      <div className="flex justify-end space-x-4 pt-4 border-t">
        <button
          type="button"
          onClick={() => router.back()}
          className="px-4 py-2 border rounded-lg text-gray-700 hover:bg-gray-50 transition"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
        >
          {loading
            ? isEdit
              ? "Updating..."
              : "Creating..."
            : isEdit
              ? "Update Product"
              : "Create Product"}
        </button>
      </div>
    </form>


  );
}
