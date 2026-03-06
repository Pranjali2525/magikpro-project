import axios from 'axios';
import { PromoValidationRequest, PromoValidationResponse, ActivePromo } from '../../types/promo';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const promoApi = {
  // Validate promo code at checkout
  validatePromo: async (data: PromoValidationRequest, brand: string): Promise<PromoValidationResponse> => {
    const response = await api.post('/public/promos/validate', data, {
      headers: { 'x-brand': brand }
    });
    return response.data;
  },

  // Get active promos for display
  getActivePromos: async (brand: string): Promise<{ success: boolean; promos: ActivePromo[] }> => {
    const response = await api.get('/public/promos/active', {
      headers: { 'x-brand': brand }
    });
    return response.data;
  },
};