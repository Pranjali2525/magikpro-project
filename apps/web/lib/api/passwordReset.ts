import axios from 'axios';
import { ForgotPasswordInput, ResetPasswordInput, ForgotPasswordResponse, ResetPasswordResponse, VerifyTokenResponse } from '../../types/auth';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const passwordResetApi = {
  // Forgot password - request reset link
  forgotPassword: async (data: ForgotPasswordInput, brand: string): Promise<ForgotPasswordResponse> => {
    const response = await api.post('/password-reset/forgot', data, {
      headers: { 'x-brand': brand }
    });
    return response.data;
  },

  // Reset password with token
  resetPassword: async (data: ResetPasswordInput, brand: string): Promise<ResetPasswordResponse> => {
    const response = await api.post('/password-reset/reset', {
      token: data.token,
      password: data.password
    }, {
      headers: { 'x-brand': brand }
    });
    return response.data;
  },

  // Verify token validity
  verifyToken: async (token: string, brand: string): Promise<VerifyTokenResponse> => {
    const response = await api.get(`/password-reset/verify/${token}`, {
      headers: { 'x-brand': brand }
    });
    return response.data;
  },
};