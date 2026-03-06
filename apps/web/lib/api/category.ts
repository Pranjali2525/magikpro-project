import axios from 'axios';
import { Category } from '../../types/product';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const categoryApi = {
  // Get categories by brand
  getCategories: async (brand: string): Promise<Category[]> => {
    try {
      const response = await api.get(`/public/categories?brand=${brand}`, {
        headers: { 'x-brand': brand } 
      });
      
      if (response.data.success) {
        return response.data.categories;
      }
      return [];
    } catch (error) {
      console.error('Error fetching categories:', error);
      return [];
    }
  },
};