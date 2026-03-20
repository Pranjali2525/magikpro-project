"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { leadService } from "@/services/lead.service";
import { brandService } from "@/services/brand.service";
import { Lead, LeadStats } from "@/types/lead.types";
import { Brand } from "@/types/brand.types";

interface LeadContextType {
  leads: Lead[];
  allLeads: Lead[];
  brands: Brand[];
  stats: LeadStats | null;
  selectedBrand: Brand | null;
  loading: boolean;
  error: string | null;
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
  goToPage: (page: number) => void;
  setPageSize: (size: number) => void;
  fetchLeads: (brandId?: string, page?: number) => Promise<void>;
  fetchBrands: () => Promise<void>;
  setSelectedBrand: (brand: Brand | null) => void;
  updateLeadStatus: (id: string, status: string) => Promise<boolean>;
  addNote: (id: string, text: string) => Promise<boolean>;
  convertLead: (id: string) => Promise<boolean>;
  deleteLead: (id: string) => Promise<boolean>;
  searchLeads: (term: string) => void;
  filterByStatus: (status: string) => void;
  filterByType: (type: string) => void;
}

const LeadContext = createContext<LeadContextType | undefined>(undefined);

export function LeadProvider({ children }: { children: React.ReactNode }) {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [allLeads, setAllLeads] = useState<Lead[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [stats, setStats] = useState<LeadStats | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<Brand | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    pages: 0
  });

  const goToPage = (page: number) => {
  if (selectedBrand) {
    fetchLeads(selectedBrand._id, page);
  } else {
    fetchLeads(undefined, page);
  }
};

const setPageSize = (size: number) => {
  setPagination(prev => ({ ...prev, limit: size, page: 1 }));
  if (selectedBrand) {
    fetchLeads(selectedBrand._id, 1);
  } else {
    fetchLeads(undefined, 1);
  }
};

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");

  useEffect(() => {
    fetchBrands();
  }, []);

  useEffect(() => {
    if (selectedBrand) {
      fetchLeads(selectedBrand._id);
    } else {
      fetchLeads();
    }
  }, [selectedBrand, searchTerm, statusFilter, typeFilter]);

  const fetchBrands = async () => {
    try {
      const response = await brandService.getBrands();
      if (response.success) {
        setBrands(response.brands);
      }
    } catch (error) {
      console.error("Error fetching brands:", error);
    }
  };

  const fetchLeads = async (brandId?: string, page: number = 1) => {
    setLoading(true);
    try {
      const response = await leadService.getLeads({
        brandId,
        search: searchTerm || undefined,
        status: statusFilter || undefined,
        type: typeFilter || undefined,
        page,
        limit: pagination.limit
      });

      if (response.success) {
        setLeads(response.leads);
        
        if (!brandId) {
          setAllLeads(response.leads);
        }
        
        setPagination(response.pagination);
        setStats(response.stats);
      } else {
        setError(response.message || "Failed to fetch leads");
      }
    } catch (error) {
      setError("Error fetching leads");
      console.error("Error fetching leads:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateLeadStatus = async (id: string, status: string): Promise<boolean> => {
    setLoading(true);
    try {
      const response = await leadService.updateLeadStatus(id, status);
      if (response.success) {
        if (selectedBrand) {
          await fetchLeads(selectedBrand._id);
        } else {
          await fetchLeads();
        }
        return true;
      } else {
        setError(response.message || "Failed to update status");
        return false;
      }
    } catch (error) {
      setError("Error updating status");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const addNote = async (id: string, text: string): Promise<boolean> => {
    setLoading(true);
    try {
      const response = await leadService.addNote(id, text);
      if (response.success) {
        if (selectedBrand) {
          await fetchLeads(selectedBrand._id);
        } else {
          await fetchLeads();
        }
        return true;
      } else {
        setError(response.message || "Failed to add note");
        return false;
      }
    } catch (error) {
      setError("Error adding note");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const convertLead = async (id: string): Promise<boolean> => {
    if (!confirm("Convert this lead to customer? They will get login credentials.")) return false;
    
    setLoading(true);
    try {
      const response = await leadService.convertLead(id);
      if (response.success) {
        if (selectedBrand) {
          await fetchLeads(selectedBrand._id);
        } else {
          await fetchLeads();
        }
        return true;
      } else {
        setError(response.message || "Failed to convert lead");
        return false;
      }
    } catch (error) {
      setError("Error converting lead");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const deleteLead = async (id: string): Promise<boolean> => {
    // if (!confirm("Are you sure you want to delete this lead?")) return false;
    
    setLoading(true);
    try {
      const response = await leadService.deleteLead(id);
      if (response.success) {
        if (selectedBrand) {
          await fetchLeads(selectedBrand._id);
        } else {
          await fetchLeads();
        }
        return true;
      } else {
        setError(response.message || "Failed to delete lead");
        return false;
      }
    } catch (error) {
      setError("Error deleting lead");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const searchLeads = (term: string) => {
    setSearchTerm(term);
  };

  const filterByStatus = (status: string) => {
    setStatusFilter(status);
  };

  const filterByType = (type: string) => {
    setTypeFilter(type);
  };

  // Calculate counts for tabs
  const totalCounts = {
    all: stats?.overview[0]?.total || 0,
    magikpro: allLeads.filter(l => l.brandId?.name === "MagikPro").length,
    nutrinative: allLeads.filter(l => l.brandId?.name === "Nutrinative").length
  };

  return (
    <LeadContext.Provider
      value={{
        leads,
        allLeads,
        brands,
        stats,
        selectedBrand,
        loading,
        error,
        pagination,
        goToPage,
        setPageSize,
        fetchLeads,
        fetchBrands,
        setSelectedBrand,
        updateLeadStatus,
        addNote,
        convertLead,
        deleteLead,
        searchLeads,
        filterByStatus,
        filterByType
      }}
    >
      {children}
    </LeadContext.Provider>
  );
}

export function useLeads() {
  const context = useContext(LeadContext);
  if (context === undefined) {
    throw new Error("useLeads must be used within a LeadProvider");
  }
  return context;
}