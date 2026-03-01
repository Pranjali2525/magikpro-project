import axios from 'axios';
import { HomeResponse } from '../../types/home';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const homeApi = {
  // Get home page data for current brand
  getHomeData: async (brand: string): Promise<HomeResponse> => {
    const response = await api.get('/home', {
      headers: { 'x-brand': brand }
    });
    return response.data;
  },
};