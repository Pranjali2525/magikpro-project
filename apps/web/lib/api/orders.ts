import axios from 'axios';
import { OrdersResponse, OrderResponse, TrackOrderResponse } from '../../types/orders';
import { ordersServerFetch } from './orders-server'; // Import the new server fetch

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

// ==================== CLIENT VERSION (with localStorage) ====================
const clientApi = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token interceptor (only runs on client)
if (typeof window !== 'undefined') {
  clientApi.interceptors.request.use((config) => {
    const brand = config.headers['x-brand'] as string || 'magikpro';
    const tokenKey = `token_${brand}`;
    const token = localStorage.getItem(tokenKey);
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });
}

export const ordersApi = {
  // ==================== SERVER VERSIONS (for Server Components) ====================
  
  // Get user orders with pagination (server)
  getUserOrdersServer: async (brand: string, page: number = 1, limit: number = 10, token?: string): Promise<OrdersResponse> => {
    return ordersServerFetch(`/orders?page=${page}&limit=${limit}`, brand, token);
  },

  // Get single order by ID (server)
  getOrderByIdServer: async (orderId: string, brand: string, token?: string): Promise<OrderResponse> => {
    return ordersServerFetch(`/orders/${orderId}`, brand, token);
  },

  // ==================== CLIENT VERSIONS (for Client Components) ====================

  // Get user orders with pagination (client)
  getUserOrders: async (brand: string, page: number = 1, limit: number = 10): Promise<OrdersResponse> => {
    const response = await clientApi.get(`/orders?page=${page}&limit=${limit}`, {
      headers: { 'x-brand': brand }
    });
    return response.data;
  },

  // Get single order by ID (client)
  getOrderById: async (orderId: string, brand: string): Promise<OrderResponse> => {
    const response = await clientApi.get(`/orders/${orderId}`, {
      headers: { 'x-brand': brand }
    });
    return response.data;
  },

  // Cancel order (client only - needs user action)
  cancelOrder: async (orderId: string, brand: string): Promise<OrderResponse> => {
    const response = await clientApi.post(`/orders/${orderId}/cancel`, {}, {
      headers: { 'x-brand': brand }
    });
    return response.data;
  },

  // Public track order (no auth needed)
  trackOrder: async (orderNumber: string, brand: string): Promise<TrackOrderResponse> => {
    const response = await clientApi.get(`/orders/track/${orderNumber}`,{
    headers: { 'x-brand': brand }
  });
    return response.data;
  },

  downloadInvoice: async (orderId: string, brand: string): Promise<void> => {
    const tokenKey = `token_${brand}`;
    const token = localStorage.getItem(tokenKey);
    
    // Create a link element to trigger download
    const link = document.createElement('a');
    link.href = `${API_BASE_URL}/invoice/${orderId}?brand=${brand}`;
    link.setAttribute('download', `invoice-${orderId}.pdf`);
    link.setAttribute('target', '_blank');
    
    // Add authorization header
    link.addEventListener('click', (e) => {
      e.preventDefault();
      fetch(link.href, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'x-brand': brand
        }
      })
      .then(response => {
        if (!response.ok) throw new Error('Download failed');
        return response.blob();
      })
      .then(blob => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `invoice-${orderId}.pdf`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      })
      .catch(err => {
        console.error('Invoice download error:', err);
        alert('Failed to download invoice. Please try again.');
      });
    });
    
    link.click();
  },
};