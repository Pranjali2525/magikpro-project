"use client";

import { useState, useEffect } from "react";
import Layout from "@/layouts/Layout";
import ProtectedRoute from "@/components/ProtectedRoute";
import ProductForm from "@/components/products/ProductForm";
import { productService, brandService, categoryService } from "@/services/product.service";
import { useRouter, useParams } from "next/navigation";
import { Brand, Category, Product } from "@/types/product.types";

function EditProductContent() {
  const router = useRouter();
  const params = useParams();
  const productId = params.id as string;

  const [product, setProduct] = useState<Product | null>(null);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchProductAndBrands();
  }, [productId]);

  const fetchProductAndBrands = async () => {
    setFetchLoading(true);
    try {
      // Fetch product details
      const productResponse = await productService.getProduct(productId);
      if (productResponse.success) {
        setProduct(productResponse.product);
      } else {
        setError("Product not found");
        return;
      }

      // Fetch brands
      const brandsResponse = await brandService.getBrands();
      if (brandsResponse.success) {
        setBrands(brandsResponse.brands);
      }

      // Fetch categories for the product's brand
      if (productResponse.product?.brandId?._id) {
        const categoriesResponse = await categoryService.getCategories(productResponse.product.brandId._id);
        if (categoriesResponse.success) {
          setCategories(categoriesResponse.categories);
        }
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      setError("Failed to load product");
    } finally {
      setFetchLoading(false);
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
      const response = await productService.updateProduct(productId, formData);
      
      if (response.success) {
        window.alert("Product edited successfully");
        router.push("/products");
      } else {
        setError(response.message || "Failed to update product");
        window.alert(response.message || "Failed to update product");
      }
    } catch (err: any) {
      setError(err.message || "Something went wrong");
      window.alert(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  if (fetchLoading) {
    return (
      <Layout>
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </Layout>
    );
  }

  if (error && !product) {
    return (
      <Layout>
        <div className="text-center py-12">
          <div className="text-red-600 mb-4">⚠️ {error}</div>
          <button
            onClick={() => router.push("/products")}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Back to Products
          </button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-gray-800">Edit Product</h1>
          <p className="text-sm text-gray-600 mt-1">
            Update product information for {product?.name}
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {/* Form */}
        {product && (
          <ProductForm
            brands={brands}
            categories={categories}
            initialData={product}
            onBrandChange={fetchCategories}
            onSubmit={handleSubmit}
            loading={loading}
            isEdit={true}
          />
        )}
      </div>
    </Layout>
  );
}

export default function EditProductPage() {
  return (
    <ProtectedRoute>
      <EditProductContent />
    </ProtectedRoute>
  );
}