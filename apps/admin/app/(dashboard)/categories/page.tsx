"use client";

import { useState } from "react";
import Layout from "@/layouts/Layout";
import ProtectedRoute from "@/components/ProtectedRoute";
import { CategoryProvider, useCategories } from "../../contexts/CategoryContext";
import CategoryColumn from "@/components/categories/CategoryColumn";
import CategoryModal from "@/components/categories/CategoryModal";
import { Category } from "@/types/category.types";

function CategoriesContent() {
  const { 
    brands, 
    magikproCategories, 
    nutrinativeCategories, 
    loading, 
    error, 
    createCategory, 
    updateCategory, 
    deleteCategory 
  } = useCategories();

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [modalMode, setModalMode] = useState<"create" | "edit">("create");
  const [defaultBrandId, setDefaultBrandId] = useState<string>("");

  // Find MagikPro and Nutrinative brands
  const magikproBrand = brands.find(b => b.name === "MagikPro" || b.slug === "magikpro");
  const nutrinativeBrand = brands.find(b => b.name === "Nutrinative" || b.slug === "nutrinative");

  const handleAddCategory = (brandId: string) => {
    setSelectedCategory(null);
    setDefaultBrandId(brandId);
    setModalMode("create");
    setModalOpen(true);
  };

  const handleEditCategory = (category: Category) => {
    setSelectedCategory(category);
    setDefaultBrandId(category.brandId?._id || "");
    setModalMode("edit");
    setModalOpen(true);
  };

  const handleDeleteCategory = async (id: string) => {
    await deleteCategory(id);
  };

  const handleSubmit = async (data: any) => {
    if (modalMode === "create") {
      return await createCategory(data);
    } else {
      if (selectedCategory) {
        return await updateCategory(selectedCategory._id, data);
      }
    }
    return false;
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-semibold text-gray-800">Categories</h1>
            <p className="text-sm text-gray-600 mt-1">
              Manage categories for MagikPro and Nutrinative
            </p>
          </div>
          <button
    onClick={() => {
      setSelectedCategory(null);
      setDefaultBrandId("");
      setModalMode("create");
      setModalOpen(true);
    }}
    className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
  >
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
    </svg>
    <span>Add Category</span>
  </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {/* Two Column Layout */}
        {loading && !magikproCategories.length && !nutrinativeCategories.length ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Column - MagikPro */}
            {magikproBrand ? (
              <CategoryColumn
                brand={magikproBrand}
                categories={magikproCategories}
                onEdit={handleEditCategory}
                onDelete={handleDeleteCategory}
                onAdd={handleAddCategory}
                loading={loading}
              />
            ) : (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
                <p className="text-yellow-800">MagikPro brand not found</p>
              </div>
            )}

            {/* Right Column - Nutrinative */}
            {nutrinativeBrand ? (
              <CategoryColumn
                brand={nutrinativeBrand}
                categories={nutrinativeCategories}
                onEdit={handleEditCategory}
                onDelete={handleDeleteCategory}
                onAdd={handleAddCategory}
                loading={loading}
              />
            ) : (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
                <p className="text-yellow-800">Nutrinative brand not found</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Create/Edit Modal */}
      <CategoryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        category={selectedCategory}
        brands={brands}
        mode={modalMode}
        defaultBrandId={defaultBrandId}
      />
    </Layout>
  );
}

export default function CategoriesPage() {
  return (
    <ProtectedRoute>
      <CategoryProvider>
        <CategoriesContent />
      </CategoryProvider>
    </ProtectedRoute>
  );
}