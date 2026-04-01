// services/blog.service.ts
import { BlogFormData } from "../types/blog.types";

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
  createBlog: async (blogData: FormData) => {
    const response = await fetch(`${API_URL}/blogs`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${getToken()}`
      },
      body: blogData
    });
    return response.json();
  },

  // Update blog
  updateBlog: async (id: string, blogData: FormData) => {
    const response = await fetch(`${API_URL}/blogs/${id}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${getToken()}`
      },
      body: blogData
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
  },

  // Build payload as FormData
  buildPayload: (data: Partial<BlogFormData>): FormData => {
    const payload = new FormData();
    if (data.brandId) payload.append("brandId", data.brandId);
    if (data.title !== undefined) payload.append("title", data.title);
    if (data.content !== undefined) payload.append("content", data.content);
    if (data.featuredImage !== undefined) payload.append("featuredImage", data.featuredImage);
    if (data.featuredImages !== undefined) payload.append("featuredImages", JSON.stringify(data.featuredImages));
    if (data.seo?.title !== undefined) payload.append("seo[title]", data.seo.title);
    if (data.seo?.description !== undefined) payload.append("seo[description]", data.seo.description);
    if (data.featuredImageFile) {
      payload.append("featuredImageFile", data.featuredImageFile);
    }
    return payload;
  }
};