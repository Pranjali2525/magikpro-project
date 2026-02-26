'use client';

import { useState, useEffect, useCallback } from 'react';
import { ProductPreview, Pagination, Category, ProductFilter } from '../../types/product';
import { productApi } from '../../lib/api/product';

export function useProducts(initialBrand: string) {
  const [products, setProducts] = useState<ProductPreview[]>([]);
  const [pagination, setPagination] = useState<Pagination>({ page: 1, limit: 12, total: 0, pages: 1 });
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = useCallback(async (filters: ProductFilter = {}, page: number = 1) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await productApi.getProducts(initialBrand, filters, page, 12);
      if (response.data) {
        setProducts(response.data.products);
        setPagination(response.data.pagination);
        if (response.data.filters?.categories) {
          setCategories(response.data.filters.categories);
        }
      }
    } catch (err) {
      setError('Failed to fetch products');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [initialBrand]);

  return {
    products,
    pagination,
    categories,
    isLoading,
    error,
    fetchProducts
  };
}