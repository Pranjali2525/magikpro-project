// contexts/BannerContext.tsx
"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { bannerService } from "@/services/banner.service";
import { brandService } from "@/services/brand.service";
import { Banner, BannerFormData } from "@/types/banner.types";
import { Brand } from "@/types/brand.types";

interface BannerContextType {
  banners: Banner[];
  brands: Brand[];
  selectedBrand: Brand | null;
  loading: boolean;
  error: string | null;
  fetchBanners: (brandId: string) => Promise<void>;
  fetchBrands: () => Promise<void>;
  setSelectedBrand: (brand: Brand | null) => void;
  createBanner: (data: BannerFormData) => Promise<boolean>;
  updateBanner: (id: string, data: Partial<BannerFormData>) => Promise<boolean>;
  deleteBanner: (id: string) => Promise<boolean>;
  reorderBanners: (bannerIds: string[]) => Promise<boolean>;
  toggleBannerStatus: (id: string, currentStatus: boolean) => Promise<boolean>;
}

const BannerContext = createContext<BannerContextType | undefined>(undefined);

export function BannerProvider({ children }: { children: React.ReactNode }) {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [selectedBrand, setSelectedBrand] = useState<Brand | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchBrands();
  }, []);

  useEffect(() => {
    if (selectedBrand) {
      fetchBanners(selectedBrand._id);
    }
  }, [selectedBrand]);

  const fetchBrands = async () => {
    try {
      const response = await brandService.getBrands();
      if (response.success) {
        setBrands(response.brands);
        // Auto-select first brand
        if (response.brands.length > 0 && !selectedBrand) {
          setSelectedBrand(response.brands[0]);
        }
      }
    } catch (error) {
      console.error("Error fetching brands:", error);
    }
  };

  const fetchBanners = async (brandId: string) => {
    setLoading(true);
    try {
      const response = await bannerService.getBanners(brandId);
      if (response.status === 'success') {
        setBanners(response.data || []);
      } else {
        setError(response.message || "Failed to fetch banners");
      }
    } catch (error) {
      setError("Error fetching banners");
      console.error("Error fetching banners:", error);
    } finally {
      setLoading(false);
    }
  };

  const createBanner = async (data: BannerFormData): Promise<boolean> => {
    setLoading(true);
    try {
      const payload = bannerService.buildPayload(data);
      const response = await bannerService.createBanner(payload);
      if (response.status === 'success') {
        if (selectedBrand) {
          await fetchBanners(selectedBrand._id);
        }
        return true;
      } else {
        setError(response.message || "Failed to create banner");
        return false;
      }
    } catch (error) {
      setError("Error creating banner");
      console.error("Error creating banner:", error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const updateBanner = async (id: string, data: Partial<BannerFormData>): Promise<boolean> => {
    setLoading(true);
    try {
      const payload = bannerService.buildPayload(data);
      const response = await bannerService.updateBanner(id, payload);
      if (response.status === 'success') {
        if (selectedBrand) {
          await fetchBanners(selectedBrand._id);
        }
        return true;
      } else {
        setError(response.message || "Failed to update banner");
        return false;
      }
    } catch (error) {
      setError("Error updating banner");
      console.error("Error updating banner:", error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const deleteBanner = async (id: string): Promise<boolean> => {
    // if (!confirm("Are you sure you want to delete this banner?")) return false;
    
    setLoading(true);
    try {
      const response = await bannerService.deleteBanner(id);
      if (response.status === 'success') {
        if (selectedBrand) {
          await fetchBanners(selectedBrand._id);
        }
        return true;
      } else {
        setError(response.message || "Failed to delete banner");
        return false;
      }
    } catch (error) {
      setError("Error deleting banner");
      console.error("Error deleting banner:", error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const reorderBanners = async (bannerIds: string[]): Promise<boolean> => {
    setLoading(true);
    try {
      const reorderData = bannerIds.map((id, index) => ({ id, order: index }));
      const response = await bannerService.reorderBanners(reorderData);
      if (response.status === 'success') {
        if (selectedBrand) {
          await fetchBanners(selectedBrand._id);
        }
        return true;
      } else {
        setError(response.message || "Failed to reorder banners");
        return false;
      }
    } catch (error) {
      setError("Error reordering banners");
      console.error("Error reordering banners:", error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const toggleBannerStatus = async (id: string, currentStatus: boolean): Promise<boolean> => {
    return await updateBanner(id, { active: !currentStatus });
  };

  return (
    <BannerContext.Provider
      value={{
        banners,
        brands,
        selectedBrand,
        loading,
        error,
        fetchBanners,
        fetchBrands,
        setSelectedBrand,
        createBanner,
        updateBanner,
        deleteBanner,
        reorderBanners,
        toggleBannerStatus
      }}
    >
      {children}
    </BannerContext.Provider>
  );
}

export function useBanners() {
  const context = useContext(BannerContext);
  if (context === undefined) {
    throw new Error("useBanners must be used within a BannerProvider");
  }
  return context;
}