"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import {
  ProductPreview,
  Pagination,
  Category,
  ProductFilter,
} from "../../../types/product";
import { productApi } from "../../../lib/api/product";
import { categoryApi } from "../../../lib/api/category"; 
import ProductHero from "../../../components/products/ProductHero";
import ProductGrid from "../../../components/products/ProductGrid";
import ProductFilters from "../../../components/products/ProductFilters";
import ProductTrustSection from "../../../components/products/ProductTrustSection";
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
  const [categories, setCategories] = useState<Category[]>(initialCategories); 
  const [isLoading, setIsLoading] = useState(false);
  const [filters, setFilters] = useState<ProductFilter>({});
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedPrice, setSelectedPrice] = useState<string>();
  const [selectedRating, setSelectedRating] = useState<string>();
  const [selectedAvailability, setSelectedAvailability] = useState<string>();
  const [selectedSort, setSelectedSort] = useState<string>();
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedSearch = useDebounce(searchQuery, 500);
  const trustSectionRef = useRef<HTMLDivElement | null>(null);
  const [isTrustVisible, setIsTrustVisible] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
      
      try {
        const fetchedCategories = await categoryApi.getCategories(brand);
        if (fetchedCategories.length > 0) {
          setCategories(fetchedCategories);
        }
      } catch (error) {
        console.error("Failed to fetch categories:", error);
      }
    };

    fetchCategories();
  }, [brand]);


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

  useEffect(() => {
    if (!trustSectionRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsTrustVisible(Boolean(entry?.isIntersecting)),
      { rootMargin: "0px 0px -20% 0px", threshold: 0.1 }
    );

    observer.observe(trustSectionRef.current);
    return () => observer.disconnect();
  }, []);


  const handleCategoryToggle = (categorySlug: string) => {
    if (!categorySlug) return;

    setSelectedCategories((prev) => {
      const next = prev.includes(categorySlug)
        ? prev.filter((item) => item !== categorySlug)
        : [...prev, categorySlug];


      setFilters((existing) => ({
        ...existing,
        category: next.length === 1 ? next[0] : undefined,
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
        const productCategorySlug = product.category?.slug?.toLowerCase() || "";
        return selectedCategories.some((selected) => productCategorySlug === selected);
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


  const trustImageSrc = useMemo(() => {
    if (displayedProducts.length === 0) return undefined;

    const pickImage = (product: ProductPreview) => {
      const hoverIndex = Number(product.hoverImageIndex);
      const hasHover = Number.isInteger(hoverIndex) && hoverIndex >= 1;
      const imageIndex = hasHover ? hoverIndex - 1 : 0;
      return product.images?.[imageIndex] || product.images?.[0];
    };

    for (const product of displayedProducts) {
      const image = pickImage(product);
      if (image) return image;
    }

    return undefined;
  }, [displayedProducts]);

  return (
    <div className="min-h-screen bg-white">
      <ProductHero
        theme={theme}
        onSearch={handleSearch}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {!isTrustVisible && (
          <ProductFilters
            brand={brand}
            categories={categories}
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
        )}

        <ProductGrid
          products={displayedProducts}
          isLoading={isLoading}
          theme={theme}
        />


        <div ref={trustSectionRef}>
          <ProductTrustSection brand={brand} theme={theme} imageSrc={trustImageSrc} />
        </div>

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
