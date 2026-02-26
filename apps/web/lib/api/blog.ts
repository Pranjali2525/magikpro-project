import axios from 'axios';
import { BlogResponse, SingleBlogResponse, BlogPreview, Blog } from '../../types/blog';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const blogApi = {
  // Get all blogs with pagination
  getBlogs: async (brand: string, page: number = 1, limit: number = 9): Promise<BlogResponse> => {
    const response = await api.get(`/blogs?page=${page}&limit=${limit}`, {
      headers: { 'x-brand': brand }
    });
    return response.data;
  },

  // Get single blog by slug
  getBlogBySlug: async (slug: string, brand: string): Promise<SingleBlogResponse> => {
    const response = await api.get(`/blogs/${slug}`, {
      headers: { 'x-brand': brand }
    });
    return response.data;
  },
};