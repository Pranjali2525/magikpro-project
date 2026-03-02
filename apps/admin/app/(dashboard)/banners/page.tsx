// app/banners/page.tsx
"use client";

import { useState } from "react";
import Layout from "@/layouts/Layout";
import ProtectedRoute from "@/components/ProtectedRoute";
import { BannerProvider, useBanners } from "../../contexts/BannerContext";
import BannerTabs from "@/components/banners/BannerTabs";
import BannerCard from "@/components/banners/BannerCard";
import BannerModal from "@/components/banners/BannerModal";
import BannerViewModal from "@/components/banners/BannerViewModal";
import { Banner } from "@/types/banner.types";

function BannersContent() {
  const { 
    banners,
    brands,
    selectedBrand,
    setSelectedBrand,
    loading,
    error,
    createBanner,
    updateBanner,
    deleteBanner,
    toggleBannerStatus,
    reorderBanners
  } = useBanners();

  const [modalOpen, setModalOpen] = useState(false);
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [selectedBanner, setSelectedBanner] = useState<Banner | null>(null);
  const [modalMode, setModalMode] = useState<"create" | "edit">("create");
  const [draggedItem, setDraggedItem] = useState<number | null>(null);

  // Calculate counts for tabs
  const bannerCounts = brands.reduce((acc, brand) => {
    acc[brand._id] = banners.filter(b => b.brandId?._id === brand._id).length;
    return acc;
  }, {} as Record<string, number>);

  const handleAddBanner = () => {
    setSelectedBanner(null);
    setModalMode("create");
    setModalOpen(true);
  };

  const handleEditBanner = (banner: Banner) => {
    setSelectedBanner(banner);
    setModalMode("edit");
    setModalOpen(true);
  };

  const handleViewBanner = (banner: Banner) => {
    setSelectedBanner(banner);
    setViewModalOpen(true);
  };

  const handleDeleteBanner = async (id: string) => {
    await deleteBanner(id);
  };

  const handleToggleStatus = async (id: string, currentStatus: boolean) => {
    await toggleBannerStatus(id, currentStatus);
  };

  const handleSubmit = async (data: any) => {
    if (modalMode === "create") {
      return await createBanner(data);
    } else {
      if (selectedBanner) {
        return await updateBanner(selectedBanner._id, data);
      }
    }
    return false;
  };

  // Drag and drop reordering
  const handleDragStart = (index: number) => {
    setDraggedItem(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedItem === null) return;
    if (draggedItem !== index) {
      const newBanners = [...banners];
      const [draggedItemContent] = newBanners.splice(draggedItem, 1);
      newBanners.splice(index, 0, draggedItemContent);
      
      // Update order numbers
      const updatedBanners = newBanners.map((b, i) => ({ ...b, order: i }));
      setSelectedBrand(selectedBrand); // This will trigger a re-render with new order
      
      // Actually reorder in backend
      reorderBanners(updatedBanners.map(b => b._id));
      
      setDraggedItem(index);
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-semibold text-gray-800">Banner Management</h1>
            <p className="text-sm text-gray-600 mt-1">
              Create and manage homepage banners for both brands
            </p>
          </div>
          
          {/* Add Banner Button */}
          <button
            onClick={handleAddBanner}
            disabled={!selectedBrand}
            className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <span>Add Banner</span>
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {/* Brand Tabs */}
        <BannerTabs 
          brands={brands}
          selectedBrand={selectedBrand}
          onSelectBrand={setSelectedBrand}
          counts={bannerCounts}
          loading={loading}
        />

        {/* Banners Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-lg shadow p-4 h-64 animate-pulse">
                <div className="h-32 bg-gray-200 rounded-lg mb-4"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        ) : banners.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg border">
            <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No banners found</h3>
            <p className="text-gray-600 mb-6">Get started by creating your first banner for {selectedBrand?.name}.</p>
            <button
              onClick={handleAddBanner}
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add First Banner
            </button>
          </div>
        ) : (
          <div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            onDragOver={(e) => e.preventDefault()}
          >
            {banners.map((banner, index) => (
              <div
                key={banner._id}
                draggable
                onDragStart={() => handleDragStart(index)}
                onDragOver={(e) => handleDragOver(e, index)}
                className="cursor-move"
              >
                <BannerCard
                  banner={banner}
                  onEdit={handleEditBanner}
                  onDelete={handleDeleteBanner}
                  onToggleStatus={handleToggleStatus}
                  onView={handleViewBanner}
                  dragHandleProps={{}}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Create/Edit Modal */}
      <BannerModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        banner={selectedBanner}
        brands={brands}
        mode={modalMode}
        defaultBrandId={selectedBrand?._id}
      />

      {/* View Modal */}
      <BannerViewModal
        isOpen={viewModalOpen}
        onClose={() => setViewModalOpen(false)}
        banner={selectedBanner}
      />
    </Layout>
  );
}

export default function BannersPage() {
  return (
    <ProtectedRoute>
      <BannerProvider>
        <BannersContent />
      </BannerProvider>
    </ProtectedRoute>
  );
}