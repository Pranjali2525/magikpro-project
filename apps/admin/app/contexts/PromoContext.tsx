// contexts/PromoContext.tsx
"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { promoServices } from "@/services/promo.service";
import { brandService } from "@/services/brand.service";
import { PromoCode, Announcement, SiteSettings } from "@/types/promo.types";
import { Brand } from "@/types/brand.types";

interface PromoContextType {
  // Promo Codes
  promos: PromoCode[];
  selectedBrand: Brand | null;
  brands: Brand[];
  loading: boolean;
  error: string | null;
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
  
  // Promo Functions
  fetchPromos: (brandId?: string, page?: number) => Promise<void>;
  setSelectedBrand: (brand: Brand | null) => void;
  createPromo: (data: any) => Promise<boolean>;
  updatePromo: (id: string, data: any) => Promise<boolean>;
  togglePromoStatus: (id: string) => Promise<boolean>;
  deletePromo: (id: string) => Promise<boolean>;
  searchPromos: (term: string) => void;
  filterByStatus: (status: string) => void;
  
  // Announcements
  announcements: Announcement[];
  fetchAnnouncements: (brandId: string) => Promise<void>;
  createAnnouncement: (data: any) => Promise<boolean>;
  updateAnnouncement: (id: string, data: any) => Promise<boolean>;
  toggleAnnouncement: (id: string) => Promise<boolean>;
  deleteAnnouncement: (id: string) => Promise<boolean>;
  reorderAnnouncements: (items: { id: string; order: number }[]) => Promise<boolean>;
  
  // Settings
  settings: SiteSettings | null;
  fetchSettings: (brandId: string) => Promise<void>;
  updateSettings: (brandId: string, data: Partial<SiteSettings>) => Promise<boolean>;
  
  // Shared
  fetchBrands: () => Promise<void>;
}

const PromoContext = createContext<PromoContextType | undefined>(undefined);

export function PromoProvider({ children }: { children: React.ReactNode }) {
  // State
  const [promos, setPromos] = useState<PromoCode[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [selectedBrand, setSelectedBrand] = useState<Brand | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    pages: 0
  });
  
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  // Effects
  useEffect(() => {
    fetchBrands();
  }, []);

  useEffect(() => {
    if (selectedBrand) {
      fetchPromos(selectedBrand._id);
      fetchAnnouncements(selectedBrand._id);
      fetchSettings(selectedBrand._id);
    }
  }, [selectedBrand, searchTerm, statusFilter]);

  // Brand Functions
  const fetchBrands = async () => {
    try {
      const response = await brandService.getBrands();
      if (response.success) {
        setBrands(response.brands);
        if (response.brands.length > 0 && !selectedBrand) {
          setSelectedBrand(response.brands[0]);
        }
      }
    } catch (error) {
      console.error("Error fetching brands:", error);
    }
  };

  // Promo Functions
  const fetchPromos = async (brandId?: string, page: number = 1) => {
    setLoading(true);
    try {
      const response = await promoServices.getPromos({
        brandId,
        search: searchTerm || undefined,
        status: statusFilter || undefined,
        page,
        limit: pagination.limit
      });

      if (response.success) {
        setPromos(response.promos);
        setPagination(response.pagination);
      } else {
        setError(response.message || "Failed to fetch promos");
      }
    } catch (error) {
      setError("Error fetching promos");
    } finally {
      setLoading(false);
    }
  };

  const createPromo = async (data: any): Promise<boolean> => {
    setLoading(true);
    try {
      const response = await promoServices.createPromo(data);
      if (response.success) {
        if (selectedBrand) {
          await fetchPromos(selectedBrand._id);
        }
        return true;
      } else {
        setError(response.message || "Failed to create promo");
        return false;
      }
    } catch (error) {
      setError("Error creating promo");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const updatePromo = async (id: string, data: any): Promise<boolean> => {
    setLoading(true);
    try {
      const response = await promoServices.updatePromo(id, data);
      if (response.success) {
        if (selectedBrand) {
          await fetchPromos(selectedBrand._id);
        }
        return true;
      } else {
        setError(response.message || "Failed to update promo");
        return false;
      }
    } catch (error) {
      setError("Error updating promo");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const togglePromoStatus = async (id: string): Promise<boolean> => {
    setLoading(true);
    try {
      const response = await promoServices.togglePromoStatus(id);
      if (response.success) {
        if (selectedBrand) {
          await fetchPromos(selectedBrand._id);
        }
        return true;
      } else {
        setError(response.message || "Failed to toggle status");
        return false;
      }
    } catch (error) {
      setError("Error toggling status");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const deletePromo = async (id: string): Promise<boolean> => {
    // if (!confirm("Are you sure you want to delete this promo code?")) return false;
    
    setLoading(true);
    try {
      const response = await promoServices.deletePromo(id);
      if (response.success) {
        if (selectedBrand) {
          await fetchPromos(selectedBrand._id);
        }
        return true;
      } else {
        setError(response.message || "Failed to delete promo");
        return false;
      }
    } catch (error) {
      setError("Error deleting promo");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const searchPromos = (term: string) => {
    setSearchTerm(term);
  };

  const filterByStatus = (status: string) => {
    setStatusFilter(status);
  };

  // Announcement Functions
  const fetchAnnouncements = async (brandId: string) => {
    try {
      const response = await promoServices.getAnnouncements(brandId);
      if (response.success) {
        setAnnouncements(response.announcements);
      }
    } catch (error) {
      console.error("Error fetching announcements:", error);
    }
  };

  const createAnnouncement = async (data: any): Promise<boolean> => {
    setLoading(true);
    try {
      const response = await promoServices.createAnnouncement(data);
      if (response.success) {
        if (selectedBrand) {
          await fetchAnnouncements(selectedBrand._id);
        }
        return true;
      } else {
        setError(response.message || "Failed to create announcement");
        return false;
      }
    } catch (error) {
      setError("Error creating announcement");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const updateAnnouncement = async (id: string, data: any): Promise<boolean> => {
    setLoading(true);
    try {
      const response = await promoServices.updateAnnouncement(id, data);
      if (response.success) {
        if (selectedBrand) {
          await fetchAnnouncements(selectedBrand._id);
        }
        return true;
      } else {
        setError(response.message || "Failed to update announcement");
        return false;
      }
    } catch (error) {
      setError("Error updating announcement");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const toggleAnnouncement = async (id: string): Promise<boolean> => {
    setLoading(true);
    try {
      const response = await promoServices.toggleAnnouncement(id);
      if (response.success) {
        if (selectedBrand) {
          await fetchAnnouncements(selectedBrand._id);
        }
        return true;
      } else {
        setError(response.message || "Failed to toggle announcement");
        return false;
      }
    } catch (error) {
      setError("Error toggling announcement");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const deleteAnnouncement = async (id: string): Promise<boolean> => {
    // if (!confirm("Are you sure you want to delete this announcement?")) return false;
    
    setLoading(true);
    try {
      const response = await promoServices.deleteAnnouncement(id);
      if (response.success) {
        if (selectedBrand) {
          await fetchAnnouncements(selectedBrand._id);
        }
        return true;
      } else {
        setError(response.message || "Failed to delete announcement");
        return false;
      }
    } catch (error) {
      setError("Error deleting announcement");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const reorderAnnouncements = async (items: { id: string; order: number }[]): Promise<boolean> => {
    setLoading(true);
    try {
      const response = await promoServices.reorderAnnouncements(items);
      if (response.success) {
        if (selectedBrand) {
          await fetchAnnouncements(selectedBrand._id);
        }
        return true;
      } else {
        setError(response.message || "Failed to reorder announcements");
        return false;
      }
    } catch (error) {
      setError("Error reordering announcements");
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Settings Functions
  const fetchSettings = async (brandId: string) => {
    try {
      const response = await promoServices.getSettings(brandId);
      if (response.success) {
        setSettings(response.settings);
      }
    } catch (error) {
      console.error("Error fetching settings:", error);
    }
  };

  const updateSettings = async (brandId: string, data: Partial<SiteSettings>): Promise<boolean> => {
    setLoading(true);
    try {
      const response = await promoServices.updateSettings(brandId, data);
      if (response.success) {
        setSettings(response.settings);
        return true;
      } else {
        setError(response.message || "Failed to update settings");
        return false;
      }
    } catch (error) {
      setError("Error updating settings");
      return false;
    } finally {
      setLoading(false);
    }
  };

  return (
    <PromoContext.Provider
      value={{
        promos,
        announcements,
        settings,
        brands,
        selectedBrand,
        loading,
        error,
        pagination,
        fetchPromos,
        setSelectedBrand,
        createPromo,
        updatePromo,
        togglePromoStatus,
        deletePromo,
        searchPromos,
        filterByStatus,
        fetchAnnouncements,
        createAnnouncement,
        updateAnnouncement,
        toggleAnnouncement,
        deleteAnnouncement,
        reorderAnnouncements,
        fetchSettings,
        updateSettings,
        fetchBrands
      }}
    >
      {children}
    </PromoContext.Provider>
  );
}

export function usePromos() {
  const context = useContext(PromoContext);
  if (context === undefined) {
    throw new Error("usePromos must be used within a PromoProvider");
  }
  return context;
}