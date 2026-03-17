"use client";

import { useState, useEffect } from "react";
import Layout from "@/layouts/Layout";
import ProtectedRoute from "@/components/ProtectedRoute";
import ProductForm from "@/components/products/ProductForm";
import { productService, brandService, categoryService } from "@/services/product.service";
import { useRouter } from "next/navigation";
import { Brand, Category } from "@/types/product.types";

function CreateProductContent() {
  const router = useRouter();
  const [brands, setBrands] = useState<Brand[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchBrands();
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

  const fetchCategories = async (brandId: string) => {
    try {
      const response = await categoryService.getCategories(brandId);
      if (response.success) {
        setCategories(response.categories);
      }
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const handleSubmit = async (formData: any) => {
    setLoading(true);
    setError("");

    try {
      const response = await productService.createProduct(formData);
      
      if (response.success) {
        window.alert("Product created successfully");
        router.push("/products");
      } else {
        setError(response.message || "Failed to create product");
        window.alert(response.message || "Failed to create product");
      }
    } catch (err: any) {
      setError(err.message || "Something went wrong");
      window.alert(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="space-y-6 cursor-pointer">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-gray-800">Create New Product</h1>
          <p className="text-sm text-gray-600 mt-1">
            Add a new product to your catalog
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {/* Form */}
        <ProductForm
          brands={brands}
          categories={categories}
          onBrandChange={fetchCategories}
          onSubmit={handleSubmit}
          loading={loading}
        />
      </div>
    </Layout>
  );
}

export default function CreateProductPage() {
  return (
    <ProtectedRoute>
      <CreateProductContent />
    </ProtectedRoute>
  );
}