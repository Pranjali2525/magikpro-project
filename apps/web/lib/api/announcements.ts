import axios from 'axios';
import { AnnouncementResponse } from '../../types/announcement';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const announcementApi = {
  // Get active announcements for current brand
  getAnnouncements: async (brand: string): Promise<AnnouncementResponse> => {
    const response = await api.get('/public/announcements', {
      headers: { 'x-brand': brand }
    });
    return response.data;
  },
};