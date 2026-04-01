// services/promo.service.ts

import { PromoFormData, SiteSettings } from "../types/promo.types";

const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/admin`;

const getToken = () => {
  return localStorage.getItem("token") || document.cookie.replace(/(?:(?:^|.*;\s*)adminToken\s*\=\s*([^;]*).*$)|^.*$/, "$1");
};

export const promoServices = {
  // Promo Codes
  getPromos: async (params?: { brandId?: string; status?: string; search?: string; page?: number; limit?: number }) => {
    const queryParams = new URLSearchParams();
    if (params?.brandId) queryParams.append("brandId", params.brandId);
    if (params?.status) queryParams.append("status", params.status);
    if (params?.search) queryParams.append("search", params.search);
    if (params?.page) queryParams.append("page", params.page.toString());
    if (params?.limit) queryParams.append("limit", params.limit.toString());

    const url = `${API_URL}/promos${queryParams.toString() ? `?${queryParams}` : ""}`;
    const response = await fetch(url, {
      headers: { Authorization: `Bearer ${getToken()}` }
    });
    return response.json();
  },

  getPromo: async (id: string) => {
    const response = await fetch(`${API_URL}/promos/${id}`, {
      headers: { Authorization: `Bearer ${getToken()}` }
    });
    return response.json();
  },

  createPromo: async (data: PromoFormData) => {
    const response = await fetch(`${API_URL}/promos`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify(data)
    });
    return response.json();
  },

  updatePromo: async (id: string, data: Partial<PromoFormData>) => {
    const response = await fetch(`${API_URL}/promos/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify(data)
    });
    return response.json();
  },

  togglePromoStatus: async (id: string) => {
    const response = await fetch(`${API_URL}/promos/${id}/toggle-status`, {
      method: "PUT",
      headers: { Authorization: `Bearer ${getToken()}` }
    });
    return response.json();
  },

  deletePromo: async (id: string) => {
    const response = await fetch(`${API_URL}/promos/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${getToken()}` }
    });
    return response.json();
  },

  // Announcements
  getAnnouncements: async (brandId: string) => {
    const response = await fetch(`${API_URL}/announcements?brandId=${brandId}`, {
      headers: { Authorization: `Bearer ${getToken()}` }
    });
    return response.json();
  },

  createAnnouncement: async (data: any) => {
    const response = await fetch(`${API_URL}/announcements`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify(data)
    });
    return response.json();
  },

  updateAnnouncement: async (id: string, data: any) => {
    const response = await fetch(`${API_URL}/announcements/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify(data)
    });
    return response.json();
  },

  toggleAnnouncement: async (id: string) => {
    const response = await fetch(`${API_URL}/announcements/${id}/toggle`, {
      method: "PUT",
      headers: { Authorization: `Bearer ${getToken()}` }
    });
    return response.json();
  },

  deleteAnnouncement: async (id: string) => {
    const response = await fetch(`${API_URL}/announcements/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${getToken()}` }
    });
    return response.json();
  },

  reorderAnnouncements: async (announcements: { id: string; order: number }[]) => {
    const response = await fetch(`${API_URL}/announcements/reorder`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify({ announcements })
    });
    return response.json();
  },

  // Site Settings
  getSettings: async (brandId: string) => {
    const response = await fetch(`${API_URL}/settings/${brandId}`, {
      headers: { Authorization: `Bearer ${getToken()}` }
    });
    return response.json();
  },

  updateSettings: async (brandId: string, data: Partial<SiteSettings>) => {
    const response = await fetch(`${API_URL}/settings/${brandId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify(data)
    });
    return response.json();
  }
};