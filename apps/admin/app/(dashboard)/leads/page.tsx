"use client";

import { useState } from "react";
import Layout from "@/layouts/Layout";
import ProtectedRoute from "@/components/ProtectedRoute";
import { LeadProvider, useLeads } from "../../contexts/LeadContext";
import LeadTabs from "@/components/leads/LeadTabs";
import LeadTable from "@/components/leads/LeadTable";
import Pagination from "@/components/ui/Pagination";
import ImportLeadsModal from "@/components/leads/ImportLeadsModal";
import { motion } from "framer-motion";
import { Users, Phone, CheckCircle2, ListFilter } from "lucide-react";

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
    ...brands.reduce((acc, brand) => ({
      ...acc,
      [brand._id]: allLeads.filter(l => l.brandId?._id === brand._id).length
    }), {})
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
      <div className="space-y-8 max-w-[1600px] mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">Leads Management</h1>
            <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg">
              Track and manage enquiries from both websites
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        {stats && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
             <StatCard 
               label="New Leads" 
               value={stats.overview[0]?.new || 0} 
               icon={Users} 
               color="blue" 
             />
             <StatCard 
               label="Contacted" 
               value={stats.overview[0]?.contacted || 0} 
               icon={Phone} 
               color="amber" 
             />
             <StatCard 
               label="Converted" 
               value={stats.overview[0]?.converted || 0} 
               icon={CheckCircle2} 
               color="emerald" 
             />
             <StatCard 
               label="Total Leads" 
               value={stats.overview[0]?.total || 0} 
               icon={ListFilter} 
               color="slate" 
             />
          </div>
        )}

        {/* Error Message */}
        {error && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/50 rounded-xl text-red-600 dark:text-red-400 text-sm font-medium flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-red-500" />
            {error}
          </motion.div>
        )}

        <div className="space-y-6">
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

function StatCard({ label, value, icon: Icon, color }: { label: string, value: number, icon: any, color: "blue" | "amber" | "emerald" | "slate" }) {
  const styles = {
    blue: "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400",
    amber: "bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400",
    emerald: "bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400",
    slate: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400",
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all duration-300 group"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">{label}</p>
          <h3 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">{value}</h3>
        </div>
        <div className={`p-3.5 rounded-xl ${styles[color]} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </motion.div>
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