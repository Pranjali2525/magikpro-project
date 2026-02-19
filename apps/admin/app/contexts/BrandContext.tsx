"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { brandService } from "@/services/brand.service";
import { Brand } from "@/types/brand.types";

interface BrandContextType {
  brands: Brand[];
  loading: boolean;
  error: string | null;
  fetchBrands: () => Promise<void>;
  createBrand: (brandData: any) => Promise<boolean>;
  updateBrand: (id: string, brandData: any) => Promise<boolean>;
  deleteBrand: (id: string) => Promise<boolean>;
  getBrand: (id: string) => Brand | undefined;
}

const BrandContext = createContext<BrandContextType | undefined>(undefined);

export function BrandProvider({ children }: { children: React.ReactNode }) {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchBrands();
  }, []);

  const fetchBrands = async () => {
    setLoading(true);
    try {
      const response = await brandService.getBrands();
      if (response.success) {
        setBrands(response.brands);
      } else {
        setError(response.message || "Failed to fetch brands");
      }
    } catch (error) {
      setError("Error fetching brands");
      console.error("Error fetching brands:", error);
    } finally {
      setLoading(false);
    }
  };

  const createBrand = async (brandData: any): Promise<boolean> => {
    setLoading(true);
    try {
      const response = await brandService.createBrand(brandData);
      if (response.success) {
        await fetchBrands(); // Refresh the list
        return true;
      } else {
        setError(response.message || "Failed to create brand");
        return false;
      }
    } catch (error) {
      setError("Error creating brand");
      console.error("Error creating brand:", error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const updateBrand = async (id: string, brandData: any): Promise<boolean> => {
    setLoading(true);
    try {
      const response = await brandService.updateBrand(id, brandData);
      if (response.success) {
        await fetchBrands(); // Refresh the list
        return true;
      } else {
        setError(response.message || "Failed to update brand");
        return false;
      }
    } catch (error) {
      setError("Error updating brand");
      console.error("Error updating brand:", error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const deleteBrand = async (id: string): Promise<boolean> => {
    setLoading(true);
    try {
      const response = await brandService.deleteBrand(id);
      if (response.success) {
        await fetchBrands(); // Refresh the list
        return true;
      } else {
        setError(response.message || "Failed to delete brand");
        return false;
      }
    } catch (error) {
      setError("Error deleting brand");
      console.error("Error deleting brand:", error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const getBrand = (id: string): Brand | undefined => {
    return brands.find(brand => brand._id === id);
  };

  return (
    <BrandContext.Provider
      value={{
        brands,
        loading,
        error,
        fetchBrands,
        createBrand,
        updateBrand,
        deleteBrand,
        getBrand
      }}
    >
      {children}
    </BrandContext.Provider>
  );
}

export function useBrands() {
  const context = useContext(BrandContext);
  if (context === undefined) {
    throw new Error("useBrands must be used within a BrandProvider");
  }
  return context;
}