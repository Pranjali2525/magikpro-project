import axios from 'axios';
import { WishlistResponse, WishlistStatusResponse } from '../../types/wishlist';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token interceptor
api.interceptors.request.use((config) => {
  const brand = config.headers['x-brand'] as string || 'magikpro';
  const tokenKey = `token_${brand}`;
  
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem(tokenKey);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export const wishlistApi = {
  // Get wishlist
  getWishlist: async (brand: string): Promise<WishlistResponse> => {
    const response = await api.get('/wishlist', {
      headers: { 'x-brand': brand }
    });
    return response.data;
  },

  // Add to wishlist
  addToWishlist: async (productId: string, brand: string): Promise<WishlistResponse> => {
    const response = await api.post('/wishlist/add', { productId }, {
      headers: { 'x-brand': brand }
    });
    return response.data;
  },

  // Remove from wishlist
  removeFromWishlist: async (productId: string, brand: string): Promise<WishlistResponse> => {
    const response = await api.delete(`/wishlist/${productId}`, {
      headers: { 'x-brand': brand }
    });
    return response.data;
  },

  // Clear wishlist
  clearWishlist: async (brand: string): Promise<WishlistResponse> => {
    const response = await api.delete('/wishlist', {
      headers: { 'x-brand': brand }
    });
    return response.data;
  },

  // Move to cart
  moveToCart: async (productId: string, brand: string): Promise<WishlistResponse> => {
    const response = await api.post(`/wishlist/${productId}/move-to-cart`, {}, {
      headers: { 'x-brand': brand }
    });
    return response.data;
  },

  // Check if in wishlist
  checkWishlistStatus: async (productId: string, brand: string): Promise<WishlistStatusResponse> => {
    const response = await api.get(`/wishlist/${productId}/status`, {
      headers: { 'x-brand': brand }
    });
    return response.data;
  },
};