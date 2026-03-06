// app/promotions/page.tsx
"use client";

import { useState } from "react";
import Layout from "@/layouts/Layout";
import ProtectedRoute from "@/components/ProtectedRoute";
import { PromoProvider, usePromos } from "../../contexts/PromoContext";
import PromoTabs from "@/components/promos/PromoTabs";
import PromoTable from "@/components/promos/PromoTable";
import PromoModal from "@/components/promos/PromoModal";
import AnnouncementsList from "@/components/promos/AnnouncementsList";
import AnnouncementModal from "@/components/promos/AnnouncementModal";
import SiteSettingsComponent from "@/components/promos/SiteSettings";
import Pagination from "@/components/ui/Pagination";

function PromotionsContent() {
  const { 
    promos, 
    announcements,
    settings,
    brands,
    selectedBrand,
    setSelectedBrand,
    loading,
    error,
    pagination,
    createPromo,
    updatePromo,
    togglePromoStatus,
    deletePromo,
    createAnnouncement,
    updateAnnouncement,
    toggleAnnouncement,
    deleteAnnouncement,
    reorderAnnouncements,
    updateSettings,
    fetchPromos,
    filterByStatus,
    searchPromos
  } = usePromos();

  const [activeTab, setActiveTab] = useState<"promos" | "announcements" | "settings">("promos");
  const [promoModalOpen, setPromoModalOpen] = useState(false);
  const [announcementModalOpen, setAnnouncementModalOpen] = useState(false);
  const [selectedPromo, setSelectedPromo] = useState<any>(null);
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<any>(null);
  const [promoMode, setPromoMode] = useState<"create" | "edit">("create");
  const [announcementMode, setAnnouncementMode] = useState<"create" | "edit">("create");

  const handleCreatePromo = () => {
    setSelectedPromo(null);
    setPromoMode("create");
    setPromoModalOpen(true);
  };

  const handleEditPromo = (promo: any) => {
    setSelectedPromo(promo);
    setPromoMode("edit");
    setPromoModalOpen(true);
  };

  const handleCreateAnnouncement = () => {
    setSelectedAnnouncement(null);
    setAnnouncementMode("create");
    setAnnouncementModalOpen(true);
  };

  const handleEditAnnouncement = (announcement: any) => {
    setSelectedAnnouncement(announcement);
    setAnnouncementMode("edit");
    setAnnouncementModalOpen(true);
  };

  const handlePromoSubmit = async (data: any) => {
    if (promoMode === "create") {
      return await createPromo(data);
    } else {
      if (selectedPromo) {
        return await updatePromo(selectedPromo._id, data);
      }
    }
    return false;
  };

  const handleAnnouncementSubmit = async (data: any) => {
    if (announcementMode === "create") {
      return await createAnnouncement(data);
    } else {
      if (selectedAnnouncement) {
        return await updateAnnouncement(selectedAnnouncement._id, data);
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
            <h1 className="text-2xl font-semibold text-gray-800">Promotions</h1>
            <p className="text-sm text-gray-600 mt-1">
              Manage promo codes, announcements, and site settings
            </p>
          </div>
        </div>

        {/* Brand Tabs */}
        <PromoTabs 
          brands={brands}
          selectedBrand={selectedBrand}
          onSelectBrand={setSelectedBrand}
          loading={loading}
        />

        {/* Section Tabs */}
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8">
            {[
              { id: "promos", name: "Promo Codes", icon: "🎫" },
              { id: "announcements", name: "Announcements", icon: "📢" },
              { id: "settings", name: "Site Settings", icon: "⚙️" }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`
                  py-3 px-1 border-b-2 font-medium text-sm transition
                  ${activeTab === tab.id
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                  }
                `}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        {/* Error Message */}
        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {/* Content Based on Active Tab */}
        {activeTab === "promos" && (
          <>
            <div className="flex justify-end">
              <button
                onClick={handleCreatePromo}
                className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                <span>Create Promo Code</span>
              </button>
            </div>

            <PromoTable
              promos={promos}
              onStatusToggle={togglePromoStatus}
              onDelete={deletePromo}
              onEdit={handleEditPromo}
            />

            {pagination.total > 0 && (
              <Pagination
                currentPage={pagination.page}
                totalPages={pagination.pages}
                totalItems={pagination.total}
                pageSize={pagination.limit}
                onPageChange={(page) => fetchPromos(selectedBrand?._id, page)}
              />
            )}
          </>
        )}

        {activeTab === "announcements" && selectedBrand && (
          <AnnouncementsList
            announcements={announcements}
            onToggle={toggleAnnouncement}
            onDelete={deleteAnnouncement}
            onEdit={handleEditAnnouncement}
            onCreate={handleCreateAnnouncement}
            onReorder={reorderAnnouncements}
          />
        )}

        {activeTab === "settings" && selectedBrand && (
          <SiteSettingsComponent
            settings={settings}
            brandId={selectedBrand._id}
            onUpdate={updateSettings}
          />
        )}
      </div>

      {/* Modals */}
      <PromoModal
        isOpen={promoModalOpen}
        onClose={() => setPromoModalOpen(false)}
        onSubmit={handlePromoSubmit}
        promo={selectedPromo}
        brands={brands}
        mode={promoMode}
        defaultBrandId={selectedBrand?._id}
      />

      <AnnouncementModal
        isOpen={announcementModalOpen}
        onClose={() => setAnnouncementModalOpen(false)}
        onSubmit={handleAnnouncementSubmit}
        announcement={selectedAnnouncement}
        brands={brands}
        mode={announcementMode}
        defaultBrandId={selectedBrand?._id}
      />
    </Layout>
  );
}

export default function PromotionsPage() {
  return (
    <ProtectedRoute>
      <PromoProvider>
        <PromotionsContent />
      </PromoProvider>
    </ProtectedRoute>
  );
}