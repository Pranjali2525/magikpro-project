import axios from 'axios';
import {
  ProductReviewsResponse,
  SubmitReviewInput,
  SubmitReviewResponse,
} from '../../types/review';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const brand = (config.headers['x-brand'] as string) || 'magikpro';
  const tokenKey = `token_${brand}`;

  if (typeof window !== 'undefined') {
    const token = localStorage.getItem(tokenKey);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }

  return config;
});

export const reviewApi = {
  getProductReviews: async (
    productId: string,
    brand: string
  ): Promise<ProductReviewsResponse> => {
    const response = await api.get(`/reviews/product/${productId}`, {
      headers: { 'x-brand': brand },
    });

    return response.data;
  },

  submitReview: async (
    productId: string,
    payload: SubmitReviewInput,
    brand: string
  ): Promise<SubmitReviewResponse> => {
    const response = await api.post(`/reviews/product/${productId}`, payload, {
      headers: { 'x-brand': brand },
    });

    return response.data;
  },
};
