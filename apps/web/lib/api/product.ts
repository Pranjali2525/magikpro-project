import axios from 'axios';
import { ProductsResponse, ProductResponse, ProductFilter } from '../../types/product';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const productApi = {
  // Get all products with filters
  getProducts: async (brand: string, filters: ProductFilter = {}, page: number = 1, limit: number = 12): Promise<ProductsResponse> => {
    const params = new URLSearchParams();
    params.append('page', page.toString());
    params.append('limit', limit.toString());
    
    if (filters.category) params.append('category', filters.category);
    if (filters.minPrice) params.append('minPrice', filters.minPrice.toString());
    if (filters.maxPrice) params.append('maxPrice', filters.maxPrice.toString());
    if (filters.search) params.append('search', filters.search);
    if (filters.sortBy) params.append('sortBy', filters.sortBy);
    if (filters.sortOrder) params.append('sortOrder', filters.sortOrder);

    const response = await api.get(`/products?${params.toString()}`, {
      headers: { 'x-brand': brand }
    });
    return response.data;
  },

  // Get single product by slug
  getProductBySlug: async (slug: string, brand: string): Promise<ProductResponse> => {
    const response = await api.get(`/products/${slug}`, {
      headers: { 'x-brand': brand }
    });
    return response.data;
  },

  // Get products by category
  getProductsByCategory: async (categorySlug: string, brand: string, page: number = 1, limit: number = 12): Promise<ProductsResponse> => {
    const response = await api.get(`/products/category/${categorySlug}?page=${page}&limit=${limit}`, {
      headers: { 'x-brand': brand }
    });
    return response.data;
  },
};