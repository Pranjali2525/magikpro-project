import axios from 'axios';
import { CartResponse, AddToCartInput, UpdateCartItemInput } from '../../types/cart';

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
  const token = localStorage.getItem(tokenKey);
  
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const cartApi = {
  // Get cart
  getCart: async (brand: string): Promise<CartResponse> => {
    const response = await api.get('/cart', {
      headers: { 'x-brand': brand }
    });
    return response.data;
  },

  // Add to cart
  addToCart: async (data: AddToCartInput, brand: string): Promise<CartResponse> => {
    const response = await api.post('/cart/add', data, {
      headers: { 'x-brand': brand }
    });
    return response.data;
  },

  // Update cart item
  updateCartItem: async (productId: string, data: UpdateCartItemInput, brand: string): Promise<CartResponse> => {
    const response = await api.put(`/cart/${productId}`, data, {
      headers: { 'x-brand': brand }
    });
    return response.data;
  },

  // Remove from cart
  removeFromCart: async (productId: string, brand: string): Promise<CartResponse> => {
    const response = await api.delete(`/cart/${productId}`, {
      headers: { 'x-brand': brand }
    });
    return response.data;
  },

  // Clear cart
  clearCart: async (brand: string): Promise<CartResponse> => {
    const response = await api.delete('/cart', {
      headers: { 'x-brand': brand }
    });
    return response.data;
  },
};