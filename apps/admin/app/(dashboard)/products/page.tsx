"use client";

import { useState } from "react";
import Layout from "@/layouts/Layout";
import ProtectedRoute from "@/components/ProtectedRoute";
import { ProductProvider, useProducts } from "../../contexts/ProductContext";
import ProductTabs from "@/components/products/ProductTabs";
import ProductTable from "@/components/products/ProductTable";
import { useRouter } from "next/navigation";
import ConfirmDialog from "@/components/common/ConfirmDialog";

function ProductsContent() {
  const { products, brands, selectedBrand, setSelectedBrand, loading } = useProducts();
  const router = useRouter();
  const [viewMode, setViewMode] = useState<"table" | "grid">("table");
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const { deleteProduct } = useProducts();


  const handleDeleteClick = (id: string) => {
    setDeleteId(id);
  };

  const confirmDelete = async () => {
    if (!deleteId) return;

    await deleteProduct(deleteId);
    setDeleteId(null);
  };

  const cancelDelete = () => {
    setDeleteId(null);
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-semibold text-gray-800">Products</h1>
            <p className="text-sm text-gray-600 mt-1">
              Manage products for both MagikPro and Nutrinative
            </p>
          </div>

          {/* Create Button */}
          <button
            onClick={() => router.push("/products/create")}
            className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <span>Add Product</span>
          </button>
        </div>

        {/* Brand Tabs */}
        <ProductTabs
          brands={brands}
          selectedBrand={selectedBrand}
          onSelectBrand={setSelectedBrand}
        />

        {/* View Mode Toggle */}
        <div className="flex justify-between items-center">
          <div className="text-sm text-gray-600">
            {products.length} products found
          </div>
          <div className="flex space-x-2 border rounded-lg p-1">
            <button
              onClick={() => setViewMode("table")}
              className={`p-2 rounded ${viewMode === "table" ? "bg-gray-200" : "hover:bg-gray-100"}`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
              </svg>
            </button>
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded ${viewMode === "grid" ? "bg-gray-200" : "hover:bg-gray-100"}`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Products Display */}
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <ProductTable
            products={products}
            viewMode={viewMode}
            onDelete={handleDeleteClick}
          />
        )}

        <ConfirmDialog
          isOpen={!!deleteId}
          title="Delete Product"
          message="Are you sure you want to delete this product?"
          onConfirm={confirmDelete}
          onCancel={cancelDelete}
        />
      </div>
    </Layout>
  );
}

export default function ProductsPage() {
  return (
    <ProtectedRoute>
      <ProductProvider>
        <ProductsContent />
      </ProductProvider>
    </ProtectedRoute>
  );
}