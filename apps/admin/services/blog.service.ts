// services/blog.service.ts
import { BlogFormData } from "@/types/blog.types";

const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/admin`;

const getToken = () => {
  return localStorage.getItem("token") || document.cookie.replace(/(?:(?:^|.*;\s*)adminToken\s*\=\s*([^;]*).*$)|^.*$/, "$1");
};

export const blogService = {
  // Get all blogs
  getBlogs: async (brandId?: string) => {
    let url = `${API_URL}/blogs`;
    if (brandId) {
      url += `?brandId=${brandId}`;
    }
    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    });
    return response.json();
  },

  // Get blogs by brand
  getBlogsByBrand: async (brandId: string) => {
    const response = await fetch(`${API_URL}/blogs/brand/${brandId}`, {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    });
    return response.json();
  },

  // Get single blog
  getBlog: async (id: string) => {
    const response = await fetch(`${API_URL}/blogs/${id}`, {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    });
    return response.json();
  },

  // Create blog
  createBlog: async (blogData: BlogFormData) => {
    const response = await fetch(`${API_URL}/blogs`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify(blogData)
    });
    return response.json();
  },

  // Update blog
  updateBlog: async (id: string, blogData: Partial<BlogFormData>) => {
    const response = await fetch(`${API_URL}/blogs/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify(blogData)
    });
    return response.json();
  },

  // Delete blog
  deleteBlog: async (id: string) => {
    const response = await fetch(`${API_URL}/blogs/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    });
    return response.json();
  }
};