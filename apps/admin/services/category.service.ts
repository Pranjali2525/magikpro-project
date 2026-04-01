import { CategoryFormData } from "../types/category.types";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const getToken = () => {
  return localStorage.getItem("token") || document.cookie.replace(/(?:(?:^|.*;\s*)adminToken\s*\=\s*([^;]*).*$)|^.*$/, "$1");
};

export const categoryService = {
  // Get all categories
  getCategories: async (brandId?: string) => {
    let url = `${API_URL}/categories`;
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

  // Get single category
  getCategory: async (id: string) => {
    const response = await fetch(`${API_URL}/categories/${id}`, {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    });
    return response.json();
  },

  // Create category
  createCategory: async (categoryData: CategoryFormData) => {
    const response = await fetch(`${API_URL}/categories`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify(categoryData)
    });
    return response.json();
  },

  // Update category
  updateCategory: async (id: string, categoryData: Partial<CategoryFormData>) => {
    const response = await fetch(`${API_URL}/categories/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify(categoryData)
    });
    return response.json();
  },

  // Delete category
  deleteCategory: async (id: string) => {
    const response = await fetch(`${API_URL}/categories/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    });
    return response.json();
  }
};