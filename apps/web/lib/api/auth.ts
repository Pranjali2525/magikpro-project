import axios from 'axios';
import { LoginInput, SignupInput, AuthResponse } from '../../types/auth';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if it exists
api.interceptors.request.use((config) => {

  const brand = config.headers['x-brand'] as string || 'magikpro';
  const tokenKey = `token_${brand}`;
  const token = localStorage.getItem(tokenKey);

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authApi = {
  // Login
  login: async (data: LoginInput, brand: string): Promise<AuthResponse> => {
    const response = await api.post('/auth/login', data, {
      headers: { 'x-brand': brand }
    });
    return response.data;
  },

  // Signup
  signup: async (data: SignupInput, brand: string): Promise<AuthResponse> => {
    const response = await api.post('/auth/signup', data, {
      headers: { 'x-brand': brand }
    });
    return response.data;
  },

  // Logout
  logout: async (brand: string): Promise<void> => {
    await api.post('/auth/logout', {}, {
      headers: { 'x-brand': brand }
    });
  },

  // Get current user
  getCurrentUser: async (brand: string): Promise<AuthResponse> => {
    const response = await api.get('/auth/me', {
      headers: { 'x-brand': brand }
    });
    return response.data;
  },
};