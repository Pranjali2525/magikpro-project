"use client";

import { useState, useEffect, useMemo } from "react";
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
import ProductPagination from "../../../components/products/ProductPagination";
import { useDebounce } from "../../../lib/hooks/useDebounce";

const LOCAL_KEYWORD_FILTERS: Record<string, string[]> = {
  "chocolate-flavour": ["chocolate"],
  "coffee-flavour": ["coffee"],
};
const LOCAL_FILTER_KEYS = Object.keys(LOCAL_KEYWORD_FILTERS);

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
  const [filters, setFilters] = useState<ProductFilter>({});
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedPrice, setSelectedPrice] = useState<string>();
  const [selectedRating, setSelectedRating] = useState<string>();
  const [selectedAvailability, setSelectedAvailability] = useState<string>();
  const [selectedSort, setSelectedSort] = useState<string>();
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
    setSelectedCategories([]);
    setSelectedPrice(undefined);
    setSelectedRating(undefined);
    setSelectedAvailability(undefined);
    setSelectedSort(undefined);
    setSearchQuery("");
  }, [brand, initialProducts, initialPagination]);

  const handleCategoryToggle = (categorySlug: string) => {
    if (!categorySlug) return;

    setSelectedCategories((prev) => {
      const next = prev.includes(categorySlug)
        ? prev.filter((item) => item !== categorySlug)
        : [...prev, categorySlug];

      const serverCategorySelections = next.filter((item) => !LOCAL_FILTER_KEYS.includes(item));
      const shouldUseServerCategory = next.length === 1 && serverCategorySelections.length === 1;

      setFilters((existing) => ({
        ...existing,
        category: shouldUseServerCategory ? serverCategorySelections[0] : undefined,
      }));
      setPagination((existing) => ({ ...existing, page: 1 }));

      return next;
    });
  };

  const handlePriceChange = (min?: number, max?: number) => {
    setFilters((prev) => ({ ...prev, minPrice: min, maxPrice: max }));
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  const handleSortChange = (sortBy: string, sortOrder: "asc" | "desc") => {
    setFilters((prev) => ({ ...prev, sortBy, sortOrder }));
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  const handleSortPresetChange = (sortPreset?: string) => {
    setSelectedSort(sortPreset);

    if (!sortPreset) {
      setFilters((prev) => ({ ...prev, sortBy: undefined, sortOrder: undefined }));
      setPagination((prev) => ({ ...prev, page: 1 }));
      return;
    }

    const sortMap: Record<string, { sortBy: string; sortOrder: "asc" | "desc" }> = {
      newest: { sortBy: "createdAt", sortOrder: "desc" },
      "price-low": { sortBy: "price", sortOrder: "asc" },
      "price-high": { sortBy: "price", sortOrder: "desc" },
      "best-selling": { sortBy: "soldCount", sortOrder: "desc" },
      "top-rated": { sortBy: "rating", sortOrder: "desc" },
    };

    const mapped = sortMap[sortPreset];
    if (!mapped) return;
    handleSortChange(mapped.sortBy, mapped.sortOrder);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  const handlePageChange = (page: number) => {
    setPagination((prev) => ({ ...prev, page }));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const clearAllFilters = () => {
    setFilters({});
    setSelectedCategories([]);
    setSelectedPrice(undefined);
    setSelectedRating(undefined);
    setSelectedAvailability(undefined);
    setSelectedSort(undefined);
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  const displayedProducts = useMemo(() => {
    let filtered = [...products];

    if (selectedCategories.length > 0) {
      filtered = filtered.filter((product) => {
        const content = `${product.name} ${product.description} ${product.category?.name || ""}`.toLowerCase();
        const productCategorySlug = product.category?.slug?.toLowerCase() || "";
        const productCategoryName = product.category?.name?.toLowerCase() || "";

        return selectedCategories.some((selected) => {
          const keywords = LOCAL_KEYWORD_FILTERS[selected];
          if (keywords) {
            return keywords.some((keyword) => content.includes(keyword));
          }

          return productCategorySlug === selected || productCategoryName === selected.replace(/-/g, " ");
        });
      });
    }

    if (selectedRating) {
      const minRating = Number(selectedRating);
      filtered = filtered.filter((product) => {
        const rating = Number((product as ProductPreview & { rating?: number }).rating);
        if (!Number.isFinite(rating)) return true;
        return rating >= minRating;
      });
    }

    if (selectedAvailability === "in-stock") {
      filtered = filtered.filter((product) => product.stock > 0);
    }

    if (selectedAvailability === "out-of-stock") {
      filtered = filtered.filter((product) => product.stock <= 0);
    }

    return filtered;
  }, [products, selectedCategories, selectedRating, selectedAvailability]);

  return (
    <div className="min-h-screen bg-white">
      <ProductHero
        theme={theme}
        onSearch={handleSearch}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <ProductFilters
          brand={brand}
          categories={initialCategories}
          selectedCategories={selectedCategories}
          selectedPrice={selectedPrice}
          selectedRating={selectedRating}
          selectedAvailability={selectedAvailability}
          selectedSort={selectedSort}
          visibleProductsCount={displayedProducts.length}
          totalProductsCount={pagination.total}
          onCategoryToggle={handleCategoryToggle}
          onPricePresetChange={setSelectedPrice}
          onRatingChange={setSelectedRating}
          onAvailabilityChange={setSelectedAvailability}
          onSortChange={handleSortPresetChange}
          onClearAll={clearAllFilters}
          onPriceChange={handlePriceChange}
        />

        <ProductGrid
          products={displayedProducts}
          isLoading={isLoading}
          theme={theme}
        />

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
  );
}
