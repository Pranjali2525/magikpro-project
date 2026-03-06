import axios from 'axios';
import { 
  CreateRazorpayOrderResponse, 
  PlaceOrderInput, 
  PlaceOrderResponse,
  VerifyPaymentInput 
} from '../../types/checkout';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token interceptor (only runs on client)
api.interceptors.request.use((config) => {
  const brand = config.headers['x-brand'] as string || 'magikpro';
  const tokenKey = `token_${brand}`;
  
  // Check if window exists (client-side)
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem(tokenKey);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export const checkoutApi = {
  createRazorpayOrder: async (brand: string,promoCode?: string): Promise<CreateRazorpayOrderResponse> => {
    const response = await api.post('/checkout/razorpay/create', {promoCode}, {
      headers: { 'x-brand': brand }
    });
    return response.data;
  },

  placeCodOrder: async (data: PlaceOrderInput & { promoCode?: string }, brand: string): Promise<PlaceOrderResponse> => {
    const response = await api.post('/checkout/cod', data, {
      headers: { 'x-brand': brand }
    });
    return response.data;
  },

  verifyRazorpayPayment: async (data: VerifyPaymentInput & { appliedPromo?: any }, brand: string): Promise<PlaceOrderResponse> => {
    const response = await api.post('/checkout/razorpay/verify', data, {
      headers: { 'x-brand': brand }
    });
    return response.data;
  },
};