"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { categoryService } from "../../services/category.service";
import { brandService } from "@/services/brand.service";
import { Category } from "@/types/category.types";
import { Brand } from "@/types/brand.types";

interface CategoryContextType {
  categories: Category[];
  brands: Brand[];
  magikproCategories: Category[];
  nutrinativeCategories: Category[];
  loading: boolean;
  error: string | null;
  fetchCategories: () => Promise<void>;
  createCategory: (categoryData: any) => Promise<boolean>;
  updateCategory: (id: string, categoryData: any) => Promise<boolean>;
  deleteCategory: (id: string) => Promise<boolean>;
  getCategory: (id: string) => Category | undefined;
}

const CategoryContext = createContext<CategoryContextType | undefined>(undefined);

export function CategoryProvider({ children }: { children: React.ReactNode }) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchBrands();
    fetchCategories();
  }, []);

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

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const response = await categoryService.getCategories();
      if (response.success) {
        setCategories(response.categories);
      } else {
        setError(response.message || "Failed to fetch categories");
      }
    } catch (error) {
      setError("Error fetching categories");
      console.error("Error fetching categories:", error);
    } finally {
      setLoading(false);
    }
  };

  // Filter categories by brand
  const magikproCategories = categories.filter(
    cat => cat.brandId?.name === "MagikPro" || cat.brandId?.slug === "magikpro"
  );

  const nutrinativeCategories = categories.filter(
    cat => cat.brandId?.name === "Nutrinative" || cat.brandId?.slug === "nutrinative"
  );

  const createCategory = async (categoryData: any): Promise<boolean> => {
    setLoading(true);
    try {
      const response = await categoryService.createCategory(categoryData);
      if (response.success) {
        await fetchCategories();
        return true;
      } else {
        setError(response.message || "Failed to create category");
        return false;
      }
    } catch (error) {
      setError("Error creating category");
      console.error("Error creating category:", error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const updateCategory = async (id: string, categoryData: any): Promise<boolean> => {
    setLoading(true);
    try {
      const response = await categoryService.updateCategory(id, categoryData);
      if (response.success) {
        await fetchCategories();
        return true;
      } else {
        setError(response.message || "Failed to update category");
        return false;
      }
    } catch (error) {
      setError("Error updating category");
      console.error("Error updating category:", error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const deleteCategory = async (id: string): Promise<boolean> => {
    setLoading(true);
    try {
      const response = await categoryService.deleteCategory(id);
      if (response.success) {
        await fetchCategories();
        return true;
      } else {
        setError(response.message || "Failed to delete category");
        return false;
      }
    } catch (error) {
      setError("Error deleting category");
      console.error("Error deleting category:", error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const getCategory = (id: string): Category | undefined => {
    return categories.find(cat => cat._id === id);
  };

  return (
    <CategoryContext.Provider
      value={{
        categories,
        brands,
        magikproCategories,
        nutrinativeCategories,
        loading,
        error,
        fetchCategories,
        createCategory,
        updateCategory,
        deleteCategory,
        getCategory
      }}
    >
      {children}
    </CategoryContext.Provider>
  );
}

export function useCategories() {
  const context = useContext(CategoryContext);
  if (context === undefined) {
    throw new Error("useCategories must be used within a CategoryProvider");
  }
  return context;
}