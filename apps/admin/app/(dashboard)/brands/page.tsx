"use client";

import { useState } from "react";
import Layout from "@/layouts/Layout";
import ProtectedRoute from "@/components/ProtectedRoute";
import { BrandProvider, useBrands } from "../../contexts/BrandContext";
import BrandsTable from "@/components/brands/BrandsTable";
import BrandModal from "@/components/brands/BrandModal";
import BrandDetailsModal from "@/components/brands/BrandDetailsModal";
import { Brand } from "@/types/brand.types";
import EmailSettingsModal from "@/components/brands/EmailSettingsModal";

function BrandsContent() {
  const { brands, loading, error, createBrand, updateBrand, deleteBrand } = useBrands();
  const [modalOpen, setModalOpen] = useState(false);
  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  const [emailModalOpen, setEmailModalOpen] = useState(false);
  const [selectedBrand, setSelectedBrand] = useState<Brand | null>(null);
  const [modalMode, setModalMode] = useState<"create" | "edit">("create");

  const handleCreate = () => {
    setSelectedBrand(null);
    setModalMode("create");
    setModalOpen(true);
  };

  const handleEdit = (brand: Brand) => {
    setSelectedBrand(brand);
    setModalMode("edit");
    setModalOpen(true);
  };

  const handleView = (brand: Brand) => {
    setSelectedBrand(brand);
    setDetailsModalOpen(true);
  };

  const handleEmailSettings = (brand: Brand) => {
    setSelectedBrand(brand);
    setEmailModalOpen(true);
  };
  const handleDelete = async (id: string) => {
    await deleteBrand(id);
  };

  const handleSubmit = async (data: any) => {
    if (modalMode === "create") {
      return await createBrand(data);
    } else {
      if (selectedBrand) {
        return await updateBrand(selectedBrand._id, data);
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
            <h1 className="text-2xl font-semibold text-gray-800">Brands</h1>
            <p className="text-sm text-gray-600 mt-1">
              Manage your brands (MagikPro, Nutrinative, etc.)
            </p>
          </div>
          
          {/* Create Button */}
          {/* <button
            onClick={handleCreate}
            className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <span>Add Brand</span>
          </button> */}
        </div>

        {/* Error Message */}
        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {/* Loading State */}
        {loading && !brands.length ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <BrandsTable
            brands={brands}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onView={handleView}
            onEmailSettings={handleEmailSettings}
          />
        )}
      </div>

      {/* Create/Edit Modal */}
      <BrandModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        brand={selectedBrand}
        mode={modalMode}
      />

      {/* View Details Modal */}
      <BrandDetailsModal
        isOpen={detailsModalOpen}
        onClose={() => setDetailsModalOpen(false)}
        brand={selectedBrand}
      />

      <EmailSettingsModal
        isOpen={emailModalOpen}
        onClose={() => setEmailModalOpen(false)}
        brand={selectedBrand}
      />
    </Layout>
  );
}

export default function BrandsPage() {
  return (
    <ProtectedRoute>
      <BrandProvider>
        <BrandsContent />
      </BrandProvider>
    </ProtectedRoute>
  );
}