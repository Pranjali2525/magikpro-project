"use client";

import { useState, useEffect } from "react";
import Layout from "@/layouts/Layout";
import ProtectedRoute from "@/components/ProtectedRoute";
import { productService } from "@/services/product.service";
import { useRouter, useParams } from "next/navigation";
import { Product } from "@/types/product.types";

function ViewProductContent() {
  const router = useRouter();
  const params = useParams();
  const productId = params.id as string;

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    fetchProduct();
  }, [productId]);

  const fetchProduct = async () => {
    setLoading(true);
    try {
      const response = await productService.getProduct(productId);
      if (response.success) {
        setProduct(response.product);
      } else {
        setError("Product not found");
      }
    } catch (error) {
      console.error("Error fetching product:", error);
      setError("Failed to load product");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </Layout>
    );
  }

  if (error || !product) {
    return (
      <Layout>
        <div className="text-center py-12">
          <div className="text-red-600 mb-4">
            ⚠️ {error || "Product not found"}
          </div>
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
      <div className="max-w-6xl mx-auto">
        {/* Header with Actions */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-gray-800">
              {product.name}
            </h1>
            <p className="text-sm text-gray-600 mt-1">
              SKU: {product.slug} | Last updated:{" "}
              {new Date(product.updatedAt).toLocaleDateString()}
            </p>
          </div>
          <div className="flex space-x-3">
            <button
              onClick={() => router.push(`/products/${productId}`)}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 flex items-center"
            >
              <svg
                className="w-4 h-4 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                />
              </svg>
              Edit Product
            </button>
            <button
              onClick={() => router.push("/products")}
              className="px-4 py-2 border rounded-lg text-gray-700 hover:bg-gray-50"
            >
              Back
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Images */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-4">
              {/* Main Image */}
              <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden mb-4">
                {product.images && product.images.length > 0 ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={product.images[selectedImage]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    No Image
                  </div>
                )}
              </div>

              {/* Thumbnail Images */}
              {product.images && product.images.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`aspect-square rounded-lg overflow-hidden border-2 ${
                        selectedImage === index
                          ? "border-blue-500"
                          : "border-transparent"
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={image}
                        alt={`${product.name} ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Info */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold mb-4">
                Product Information
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Brand</p>
                  <p className="font-medium">{product.brandId?.name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Category</p>
                  <p className="font-medium">{product.categoryId?.name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Price</p>
                  <p className="font-medium text-xl text-green-600">
                    ₹{product.price}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Stock Status</p>
                  <p
                    className={`font-medium ${
                      product.stock > 0 ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {product.stock > 0
                      ? `${product.stock} in stock`
                      : "Out of stock"}
                  </p>
                </div>
              </div>

              {/* Description */}
              <div className="mt-4">
                <p className="text-sm text-gray-600 mb-2">Description</p>
                <p className="text-gray-800">{product.description}</p>
              </div>
            </div>

            {/* Ingredients & Benefits */}
            <div className="grid grid-cols-2 gap-6">
              {/* Ingredients */}
              {product.ingredients && product.ingredients.length > 0 && (
                <div className="bg-white rounded-lg shadow p-6">
                  <h2 className="text-lg font-semibold mb-4">Ingredients</h2>
                  <ul className="space-y-2">
                    {product.ingredients.map((ingredient, index) => (
                      <li
                        key={index}
                        className="flex items-center text-gray-800"
                      >
                        <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                        {ingredient}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Benefits */}
              {product.benefits && product.benefits.length > 0 && (
                <div className="bg-white rounded-lg shadow p-6">
                  <h2 className="text-lg font-semibold mb-4">Benefits</h2>
                  <ul className="space-y-2">
                    {product.benefits.map((benefit, index) => (
                      <li
                        key={index}
                        className="flex items-center text-gray-800"
                      >
                        <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {product.usageInstructions && (
                <div className="bg-white rounded-lg shadow p-6">
                  <h2 className="text-lg font-semibold mb-4">
                    Usage Instructions
                  </h2>
                  <div className="prose max-w-none">
                    <p className="text-gray-700 whitespace-pre-wrap">
                      {product.usageInstructions}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Nutrition Information */}
            {product.nutrition && (
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-lg font-semibold mb-4">
                  Nutrition Information (per serving)
                </h2>
                <div className="grid grid-cols-4 gap-4">
                  {product.nutrition.calories && (
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-600">Calories</p>
                      <p className="font-semibold text-lg">
                        {product.nutrition.calories}
                      </p>
                    </div>
                  )}
                  {product.nutrition.protein && (
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-600">Protein</p>
                      <p className="font-semibold text-lg">
                        {product.nutrition.protein}
                      </p>
                    </div>
                  )}
                  {product.nutrition.fat && (
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-600">Fat</p>
                      <p className="font-semibold text-lg">
                        {product.nutrition.fat}
                      </p>
                    </div>
                  )}
                  {product.nutrition.carbs && (
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-600">Carbs</p>
                      <p className="font-semibold text-lg">
                        {product.nutrition.carbs}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* SEO Information */}
            {product.seo && (
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-lg font-semibold mb-4">SEO Information</h2>
                <div className="space-y-3">
                  {product.seo.title && (
                    <div>
                      <p className="text-sm text-gray-600">SEO Title</p>
                      <p className="text-gray-800">{product.seo.title}</p>
                    </div>
                  )}
                  {product.seo.description && (
                    <div>
                      <p className="text-sm text-gray-600">SEO Description</p>
                      <p className="text-gray-800">{product.seo.description}</p>
                    </div>
                  )}
                  {product.seo.keywords && product.seo.keywords.length > 0 && (
                    <div>
                      <p className="text-sm text-gray-600">Keywords</p>
                      <div className="flex flex-wrap gap-2 mt-1">
                        {product.seo.keywords.map((keyword, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-gray-100 text-gray-700 text-sm rounded"
                          >
                            {keyword}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default function ViewProductPage() {
  return (
    <ProtectedRoute>
      <ViewProductContent />
    </ProtectedRoute>
  );
}
