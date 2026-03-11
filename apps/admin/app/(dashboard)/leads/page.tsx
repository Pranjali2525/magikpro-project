"use client";

import { useState } from "react";
import Layout from "@/layouts/Layout";
import ProtectedRoute from "@/components/ProtectedRoute";
import { LeadProvider, useLeads } from "../../contexts/LeadContext";
import LeadTabs from "@/components/leads/LeadTabs";
import LeadTable from "@/components/leads/LeadTable";
import Pagination from "@/components/ui/Pagination";
import ImportLeadsModal from "@/components/leads/ImportLeadsModal";

function LeadsContent() {
  const { 
    leads, 
    allLeads,
    brands, 
    stats,
    selectedBrand, 
    setSelectedBrand,
    loading,
    error,
    pagination,      
    goToPage,         
    setPageSize,
    updateLeadStatus,
    addNote,
    convertLead,
    deleteLead,
    fetchLeads,
  } = useLeads();

  const [importModalOpen, setImportModalOpen] = useState(false);

  // Calculate counts for tabs
  const totalCounts = {
    all: stats?.overview[0]?.total || 0,
    magikpro: allLeads.filter(l => l.brandId?.name === "MagikPro").length,
    nutrinative: allLeads.filter(l => l.brandId?.name === "Nutrinative").length
  };

  const refreshLeads = () => {
  if (selectedBrand) {
    fetchLeads(selectedBrand._id);
  } else {
    fetchLeads();
  }
};


const handleImport = () => {
    setImportModalOpen(true);
  };

  const handleImportSuccess = () => {
    // Refresh the leads list
      refreshLeads();
  };


  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-semibold text-gray-800">Leads Management</h1>
            <p className="text-sm text-gray-600 mt-1">
              Track and manage enquiries from both websites
            </p>
          </div>

          {/* Stats Summary */}
          {stats && (
            <div className="flex space-x-6">
              <div className="text-right">
                <p className="text-xs text-gray-500">New</p>
                <p className="text-xl font-semibold text-blue-600">{stats.overview[0]?.new || 0}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500">Contacted</p>
                <p className="text-xl font-semibold text-yellow-600">{stats.overview[0]?.contacted || 0}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500">Converted</p>
                <p className="text-xl font-semibold text-green-600">{stats.overview[0]?.converted || 0}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500">Total</p>
                <p className="text-xl font-semibold text-gray-600">{stats.overview[0]?.total || 0}</p>
              </div>
            </div>
          )}
        </div>

        {/* Error Message */}
        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        <div className="space-y-0">
          {/* Brand Tabs */}
          <LeadTabs 
            brands={brands}
            selectedBrand={selectedBrand}
            onSelectBrand={setSelectedBrand}
            counts={totalCounts}
            loading={loading}
          />

          {/* Leads Table */}
          {loading && leads.length === 0 ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          ) : (
            <LeadTable
              leads={leads}
              onStatusUpdate={updateLeadStatus}
              onAddNote={addNote}
              onConvert={convertLead}
              onDelete={deleteLead}
              onUpdate={refreshLeads}
              onImport={handleImport}           
            />
          )}
        </div>

   
        <ImportLeadsModal
          isOpen={importModalOpen}
          onClose={() => setImportModalOpen(false)}
          onSuccess={handleImportSuccess}
        />
     

        {pagination.total > 0 && (
      <Pagination
        currentPage={pagination.page}
        totalPages={pagination.pages}
        totalItems={pagination.total}
        pageSize={pagination.limit}
        onPageChange={goToPage}
        onPageSizeChange={setPageSize}
        showPageSize={true}
      />
    )}
      </div>
    </Layout>
  );
}

export default function LeadsPage() {
  return (
    <ProtectedRoute>
      <LeadProvider>
        <LeadsContent />
      </LeadProvider>
    </ProtectedRoute>
  );
}