"use client";

import { useState, useEffect } from "react";
import {
  ProductPreview,
  Pagination,
  Category,
  ProductFilter,
} from "../../../types/product";
import { productApi } from "../../../lib/api/product";
import ProductHero from "../../../components/products/ProductHero";
import ProductGrid from "../../../components/products/ProductGrid";
import ProductFilters from "../../../components/products/ProductFilters";
import ProductSort from "../../../components/products/ProductSort";
import ProductPagination from "../../../components/products/ProductPagination";
import { useDebounce } from "../../../lib/hooks/useDebounce";

interface ProductsClientProps {
  initialProducts: ProductPreview[];
  initialPagination: Pagination;
  initialCategories: Category[];
  theme: any;
  brand: string;
}

export default function ProductsClient({
  initialProducts,
  initialPagination,
  initialCategories,
  theme,
  brand,
}: ProductsClientProps) {
  const [products, setProducts] = useState(initialProducts);
  const [pagination, setPagination] = useState(initialPagination);
  const [isLoading, setIsLoading] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filters, setFilters] = useState<ProductFilter>({});
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedSearch = useDebounce(searchQuery, 500);

  const fetchProducts = async () => {
    setIsLoading(true);
    try {
      const response = await productApi.getProducts(
        brand,
        { ...filters, search: debouncedSearch },
        pagination.page,
        12,
      );
      if (response.data) {
        setProducts(response.data.products);
        setPagination(response.data.pagination);
      }
    } catch (error) {
      console.error("Failed to fetch products:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [filters, debouncedSearch, pagination.page]);

  useEffect(() => {
    setProducts(initialProducts);
    setPagination(initialPagination);
    setFilters({});
    setSearchQuery("");
  }, [brand, initialProducts, initialPagination]);

  const handleCategoryChange = (categorySlug?: string) => {
    setFilters((prev) => ({ ...prev, category: categorySlug }));
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  const handlePriceChange = (min?: number, max?: number) => {
    setFilters((prev) => ({ ...prev, minPrice: min, maxPrice: max }));
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  const handleSortChange = (sortBy: string, sortOrder: "asc" | "desc") => {
    setFilters((prev) => ({ ...prev, sortBy, sortOrder }));
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  const handlePageChange = (page: number) => {
    setPagination((prev) => ({ ...prev, page }));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white">
      <ProductHero
        theme={theme}
        onSearch={handleSearch}
        onFilterToggle={() => setIsFilterOpen(true)}
        totalProducts={pagination.total}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex gap-8">
          {/* Filters */}
          <ProductFilters
            categories={initialCategories}
            selectedCategory={filters.category}
            onCategoryChange={handleCategoryChange}
            onPriceChange={handlePriceChange}
            theme={theme}
            isOpen={isFilterOpen}
            onClose={() => setIsFilterOpen(false)}
          />

          {/* Main Content */}
          <div className="flex-1">
            {/* Header with Sort */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-gray-500">
                Showing {products.length} of {pagination.total} products
              </p>
              <ProductSort onSortChange={handleSortChange} theme={theme} />
            </div>

            {/* Products Grid */}
            <ProductGrid
              products={products}
              isLoading={isLoading}
              theme={theme}
            />

            {/* Pagination */}
            {pagination.pages > 1 && (
              <ProductPagination
                currentPage={pagination.page}
                totalPages={pagination.pages}
                onPageChange={handlePageChange}
                theme={theme}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
