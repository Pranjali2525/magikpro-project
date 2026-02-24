import axios from 'axios';
import { UpdateProfileData, ChangePasswordData, ProfileResponse, UserProfile } from '../../types/profile';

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

export const profileApi = {
  // Get profile
  getProfile: async (brand: string): Promise<UserProfile> => {
    const response = await api.get<ProfileResponse>('/user/profile', {
      headers: { 'x-brand': brand }
    });
    
    if (response.data.status === 'success' && response.data.data?.user) {
      return response.data.data.user;
    }
    throw new Error(response.data.message || 'Failed to fetch profile');
  },

  // Update profile
  updateProfile: async (data: UpdateProfileData, brand: string): Promise<UserProfile> => {
    const response = await api.put<ProfileResponse>('/user/profile', data, {
      headers: { 'x-brand': brand }
    });
    
    if (response.data.status === 'success' && response.data.data?.user) {
      return response.data.data.user;
    }
    throw new Error(response.data.message || 'Failed to update profile');
  },

  // Change password
  changePassword: async (data: ChangePasswordData, brand: string): Promise<string> => {
    const response = await api.post('/user/profile/change-password', data, {
      headers: { 'x-brand': brand }
    });
    
    if (response.data.status === 'success') {
      return response.data.message;
    }
    throw new Error(response.data.message || 'Failed to change password');
  },
};