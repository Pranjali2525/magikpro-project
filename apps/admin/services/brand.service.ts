import { BrandFormData } from "../types/brand.types";
const API_URL = process.env.NEXT_PUBLIC_API_URL;

const getToken = () => {
  return localStorage.getItem("token") || document.cookie.replace(/(?:(?:^|.*;\s*)adminToken\s*\=\s*([^;]*).*$)|^.*$/, "$1");
};

export const brandService = {
  // Get all brands
  getBrands: async () => {
    const response = await fetch(`${API_URL}/brands`, {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    });
    return response.json();
  },

  // Get single brand
  getBrand: async (id: string) => {
    const response = await fetch(`${API_URL}/brands/${id}`, {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    });
    return response.json();
  },

  // Create brand
  createBrand: async (brandData: BrandFormData) => {
    const response = await fetch(`${API_URL}/brands`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify(brandData)
    });
    return response.json();
  },

  // Update brand
  updateBrand: async (id: string, brandData: Partial<BrandFormData>) => {
    const response = await fetch(`${API_URL}/brands/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify(brandData)
    });
    return response.json();
  },

  // Delete brand
  deleteBrand: async (id: string) => {
    const response = await fetch(`${API_URL}/brands/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    });
    return response.json();
  }
};