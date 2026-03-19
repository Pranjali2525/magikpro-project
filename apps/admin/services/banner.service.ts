import { BannerFormData } from "@/types/banner.types";

const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/admin`;

const getToken = () => {
  return localStorage.getItem("token") || document.cookie.replace(/(?:(?:^|.*;\s*)adminToken\s*\=\s*([^;]*).*$)|^.*$/, "$1");
};

export const bannerService = {
  // Get banners by brand
  getBanners: async (brandId: string) => {
    const response = await fetch(`${API_URL}/banners?brandId=${brandId}`, {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    });
    return response.json();
  },

  // Create banner
  createBanner: async (data: BannerFormData) => {
    const response = await fetch(`${API_URL}/banners`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify(data)
    });
    return response.json();
  },

  // Update banner
  updateBanner: async (id: string, data: Partial<BannerFormData>) => {
    const response = await fetch(`${API_URL}/banners/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify(data)
    });
    return response.json();
  },

  // Delete banner
  deleteBanner: async (id: string) => {
    const response = await fetch(`${API_URL}/banners/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    });
    return response.json();
  },

  // Reorder banners
  reorderBanners: async (banners: { id: string; order: number }[]) => {
    const response = await fetch(`${API_URL}/banners/reorder`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify({ banners })
    });
    return response.json();
  }
};