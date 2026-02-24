import axios from 'axios';
import { 
  Address, 
  CreateAddressInput, 
  UpdateAddressInput,
  AddressResponse,
  AddressesResponse,
  AddressFormData 
} from '../../types/address';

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

export const addressesApi = {
  // Get all addresses
  getAddresses: async (brand: string): Promise<Address[]> => {
    const response = await api.get<AddressesResponse>('/user/addresses', {
      headers: { 'x-brand': brand }
    });
    
    if (response.data.status === 'success' && response.data.data?.addresses) {
      return response.data.data.addresses;
    }
    throw new Error(response.data.message || 'Failed to fetch addresses');
  },

  // Get single address
  getAddress: async (id: string, brand: string): Promise<Address> => {
    const response = await api.get<AddressResponse>(`/user/addresses/${id}`, {
      headers: { 'x-brand': brand }
    });
    
    if (response.data.status === 'success' && response.data.data?.address) {
      return response.data.data.address;
    }
    throw new Error(response.data.message || 'Failed to fetch address');
  },

  // Create address
  createAddress: async (data: AddressFormData, brand: string): Promise<Address> => {
    const response = await api.post<AddressResponse>('/user/addresses', data, {
      headers: { 'x-brand': brand }
    });
    
    if (response.data.status === 'success' && response.data.data?.address) {
      return response.data.data.address;
    }
    throw new Error(response.data.message || 'Failed to create address');
  },

  // Update address
  updateAddress: async (id: string, data: AddressFormData, brand: string): Promise<Address> => {
    const response = await api.put<AddressResponse>(`/user/addresses/${id}`, data, {
      headers: { 'x-brand': brand }
    });
    
    if (response.data.status === 'success' && response.data.data?.address) {
      return response.data.data.address;
    }
    throw new Error(response.data.message || 'Failed to update address');
  },

  // Delete address
  deleteAddress: async (id: string, brand: string): Promise<void> => {
    const response = await api.delete(`/user/addresses/${id}`, {
      headers: { 'x-brand': brand }
    });
    
    if (response.data.status !== 'success') {
      throw new Error(response.data.message || 'Failed to delete address');
    }
  },

  // Set default address
  setDefaultAddress: async (id: string, brand: string): Promise<void> => {
    const response = await api.patch(`/user/addresses/${id}/default`, {}, {
      headers: { 'x-brand': brand }
    });
    
    if (response.data.status !== 'success') {
      throw new Error(response.data.message || 'Failed to set default address');
    }
  },
};