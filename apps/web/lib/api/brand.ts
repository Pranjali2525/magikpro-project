import axios from 'axios';
import { Brand, BrandResponse } from '../../types/brand';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const brandApi = {
  // Get brand about page data
  getBrandAbout: async (brand: string): Promise<Brand> => {
    const response = await api.get<BrandResponse>('/brand/about', {
      headers: { 'x-brand': brand }
    });
    
    if (response.data.status === 'success' && response.data.data?.brand) {
      return response.data.data.brand;
    }
    throw new Error(response.data.message || 'Failed to fetch brand information');
  },
};