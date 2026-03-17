"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { productService, brandService, categoryService } from "@/services/product.service";
import { Product, Brand, Category } from "@/types/product.types";

interface ProductContextType {
  products: Product[];
  brands: Brand[];
  categories: Category[];
  selectedBrand: Brand | null;
  loading: boolean;
  error: string | null;
  fetchProducts: (brandId?: string) => Promise<void>;
  fetchBrands: () => Promise<void>;
  fetchCategories: (brandId?: string) => Promise<void>;
  setSelectedBrand: (brand: Brand | null) => void;
  deleteProduct: (id: string) => Promise<void>;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export function ProductProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedBrand, setSelectedBrand] = useState<Brand | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch brands on mount
  useEffect(() => {
    fetchBrands();
  }, []);

  // Fetch products when selected brand changes
  useEffect(() => {
    if (selectedBrand) {
      fetchProducts(selectedBrand._id);
      fetchCategories(selectedBrand._id);
    } else {
      setProducts([]);
      setCategories([]);
    }
  }, [selectedBrand]);

  const fetchBrands = async () => {
    try {
      const response = await brandService.getBrands();
      if (response.success) {
        setBrands(response.brands);
        // Auto-select first brand if available
        if (response.brands.length > 0 && !selectedBrand) {
          setSelectedBrand(response.brands[0]);
        }
      }
    } catch (error) {
      console.error("Error fetching brands:", error);
    }
  };

  const fetchProducts = async (brandId?: string) => {
    setLoading(true);
    try {
      const response = await productService.getProductsByBrand(brandId || "");
      if (response.success) {
        setProducts(response.products);
      }
    } catch (error) {
      setError("Failed to fetch products");
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async (brandId?: string) => {
    try {
      const response = await categoryService.getCategories(brandId);
      if (response.success) {
        setCategories(response.categories);
      }
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const deleteProduct = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    
    try {
      const response = await productService.deleteProduct(id);
      if (response.success) {
        setProducts(products.filter(p => p._id !== id));
        window.alert("Product deleted successfully");
      } else {
        window.alert(response.message || "Failed to delete product");
      }
    } catch (error) {
      console.error("Error deleting product:", error);
      window.alert("Something went wrong while deleting product");
    }
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        brands,
        categories,
        selectedBrand,
        loading,
        error,
        fetchProducts,
        fetchBrands,
        fetchCategories,
        setSelectedBrand,
        deleteProduct
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductContext);
  if (context === undefined) {
    throw new Error("useProducts must be used within a ProductProvider");
  }
  return context;
}