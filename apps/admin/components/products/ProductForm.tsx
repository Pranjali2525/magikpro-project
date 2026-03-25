"use client";

import { useState } from "react";
import { Brand, Category } from "@/types/product.types";
import { useRouter } from "next/navigation";
import { 
  Upload, 
  X, 
  Image as ImageIcon, 
  Info, 
  Activity, 
  Search, 
  Save, 
  ArrowLeft, 
  Loader2, 
  DollarSign, 
  Package,
  Layers,
  FileText,
  Utensils
} from "lucide-react";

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
      className="w-full space-y-8 pb-10"
    >
      {/* Sticky Header */}
        <button
          type="button"
          onClick={() => router.back()}
          className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-500 hover:text-slate-700"
        >
          <ArrowLeft size={24} /> 
        </button>
        <h1 className="text-xl font-bold text-slate-800">
          {isEdit ? "Edit Product" : "Create Product"}
        </h1>

      {/* Section 1: Basic Information */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-3">
          <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
            <Info size={20} />
          </div>
          <h2 className="font-bold text-slate-800 text-lg">Basic Information</h2>
        </div>
        
        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Website/Brand Dropdown */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Website <span className="text-red-500">*</span>
            </label>
            <select
              required
              value={formData.brandId}
              onChange={handleBrandChange}
              className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/30 hover:bg-slate-50"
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
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Category
            </label>
            <select
              value={formData.categoryId}
              onChange={(e) =>
                setFormData({ ...formData, categoryId: e.target.value })
              }
              className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/30 hover:bg-slate-50 disabled:opacity-50"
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
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Product Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400"
              placeholder="e.g., Whey Protein Powder"
            />
          </div>

          {/* Description */}
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              required
              rows={5}
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400 resize-y"
              placeholder="Product description..."
            />
          </div>

          {/* Price and Stock */}
          <div className="relative">
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Price (₹) <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <DollarSign size={16} />
              </div>
            <input
              type="number"
              required
              min="0"
              step="1"
              value={formData.price}
              onChange={(e) =>
                setFormData({ ...formData, price: e.target.value })
              }
                className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              placeholder="2499"
            />
          </div>
          </div>

          <div className="relative">
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Original Price (₹)
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <DollarSign size={16} />
              </div>
            <input
              type="number"
              min="0"
              step="1"
              value={formData.originalPrice}
              onChange={(e) =>
                setFormData({ ...formData, originalPrice: e.target.value })
              }
                className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              placeholder="450"
            />
            </div>
            <p className="text-xs text-slate-500 mt-1.5 flex items-center gap-1">
              <Info size={12} />
              Used as cut-line price on product card.
            </p>
          </div>

          <div className="relative">
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Stock <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Package size={16} />
              </div>
            <input
              type="number"
              required
              min="0"
              value={formData.stock}
              onChange={(e) =>
                setFormData({ ...formData, stock: e.target.value })
              }
                className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              placeholder="100"
            />
          </div>
        </div>
      </div>


      {/* Images */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-3">
          <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
            <ImageIcon size={20} />
          </div>
          <h2 className="font-bold text-slate-800 text-lg">Product Images</h2>
        </div>

        <div className="p-8">
        {/* URL Input */}
          <label className="block text-sm font-semibold text-slate-700 mb-2">
          Image URLs (one per line)
        </label>
        <textarea
          rows={3}
          value={formData.images}
          onChange={(e) => setFormData({ ...formData, images: e.target.value })}
            className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all placeholder:text-slate-400 font-mono text-sm"
          placeholder="https://example.com/image1.jpg&#10;https://example.com/image2.jpg"
        />

          <div className="mt-4">
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Hover Image Index
            </label>
            <input
              type="number"
              min="1"
              step="1"
              value={formData.hoverImageIndex}
              onChange={(e) =>
                setFormData({ ...formData, hoverImageIndex: e.target.value })
              }
              className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
              placeholder="2"
            />
            <p className="text-xs text-slate-500 mt-1.5 flex items-center gap-1">
              <Info size={12} />
              1-based index: 1 means first image, 2 means second image on hover.
            </p>
          </div>

        {/* Upload Box */}
        <div
            className={`mt-6 border-2 border-dashed rounded-2xl p-10 text-center transition-all duration-200 ${
              isDragging 
                ? "border-blue-500 bg-blue-50/50 scale-[1.01]" 
                : "border-slate-300 hover:border-blue-400 hover:bg-slate-50"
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
                <div className="p-4 bg-white rounded-full shadow-sm border border-slate-100 mb-2">
                  <Upload className="w-8 h-8 text-blue-500" />
                </div>
                <p className="text-slate-700 font-semibold text-lg">
                {isDragging ? "Drop files here..." : "Click to upload or drag & drop"}
              </p>
                <p className="text-sm text-slate-500">
                PNG, JPG (multiple allowed)
              </p>
            </div>
          </label>
        </div>

        {/* Preview Images */}
        {files && files.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mt-6">
            {Array.from(files).map((file, index) => (
                <div key={index} className="relative group aspect-square rounded-xl overflow-hidden border border-slate-200 shadow-sm">
                <img
                  src={URL.createObjectURL(file)}
                  alt="preview"
                  onClick={() => setPreviewImage(URL.createObjectURL(file))}
                    className="w-full h-full object-cover cursor-zoom-in hover:scale-110 transition duration-500"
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
                    className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition-all hover:bg-red-600"
                >
                    <X size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
      </div>

      {/* Ingredients & Benefits */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-3">
          <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600">
            <Layers size={20} />
          </div>
          <h2 className="font-bold text-slate-800 text-lg">Detailed Information</h2>
        </div>
        
        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Ingredients</label>
          <textarea
            rows={5}
            value={formData.ingredients}
            onChange={(e) =>
              setFormData({ ...formData, ingredients: e.target.value })
            }
              className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all placeholder:text-slate-400"
            placeholder="Whey Protein Isolate&#10;Natural Flavors&#10;Stevia"
          />
            <p className="text-xs text-slate-500 mt-1.5">One ingredient per line</p>
        </div>

        <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Benefits</label>
          <textarea
            rows={5}
            value={formData.benefits}
            onChange={(e) =>
              setFormData({ ...formData, benefits: e.target.value })
            }
              className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all placeholder:text-slate-400"
            placeholder="Builds muscle&#10;Improves recovery&#10;Boosts immunity"
          />
            <p className="text-xs text-slate-500 mt-1.5">One benefit per line</p>
        </div>
        
        <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-slate-700 mb-2">Usage Instructions</label>
          <textarea
            rows={4}
            value={formData.usageInstructions}
            onChange={(e) =>
              setFormData({ ...formData, usageInstructions: e.target.value })
            }
              className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all placeholder:text-slate-400"
            placeholder="How to use this product&#10;e.g., Mix one scoop with 200ml water, consume post-workout"
          />
        </div>
      </div>
      </div>

      {/* Nutrition Information */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-3">
          <div className="p-2 bg-orange-50 rounded-lg text-orange-600">
            <Utensils size={20} />
          </div>
          <h2 className="font-bold text-slate-800 text-lg">Nutrition Facts (per serving)</h2>
        </div>
        
        <div className="p-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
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
              className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
              placeholder="120"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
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
              className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
              placeholder="24g"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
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
              className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
              placeholder="1.5g"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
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
              className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
              placeholder="3g"
            />
          </div>
        </div>
      </div>

      {/* SEO Information */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-3">
          <div className="p-2 bg-purple-50 rounded-lg text-purple-600">
            <Search size={20} />
          </div>
          <h2 className="font-bold text-slate-800 text-lg">Search Engine Optimization</h2>
        </div>
        
        <div className="p-8 space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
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
              className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all"
              placeholder="Premium Whey Protein - MagikPro"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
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
              className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all"
              placeholder="High-quality whey protein for muscle growth..."
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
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
              className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all"
              placeholder="whey protein, muscle building, protein powder"
            />
            <p className="text-xs text-slate-500 mt-1.5">
              Comma separated keywords
            </p>
          </div>
        </div>
      </div>

      {previewImage && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 animate-in fade-in duration-200"
          onClick={() => setPreviewImage(null)}
        >
          <div className="relative">
            <img
              src={previewImage}
              alt="preview"
              className="max-h-[85vh] max-w-[90vw] rounded-xl shadow-2xl"
            />

            {/* Close button */}
            <button
              type="button"
              onClick={() => setPreviewImage(null)}
              className="absolute -top-12 right-0 p-2 bg-white/10 text-white hover:bg-white/20 rounded-full transition-colors"
            >
              <X size={24} />
            </button>
          </div>
        </div>
      )}

      {/* Form Actions */}
      <div className="flex items-center justify-end gap-4 pt-4">
        <button
          type="button"
          onClick={() => router.back()}
          className="px-6 py-3 border border-slate-200 rounded-xl text-slate-600 font-medium hover:bg-slate-50 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading}
          className="px-8 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 hover:shadow-blue-300 disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2 min-w-37.5 justify-center"
        >
          {loading ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
          {loading ? "Saving..." : "Save Product"}
        </button>
      </div>
      </div>
    </form>


  );
}
