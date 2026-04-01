import { BannerFormData } from "../types/banner.types";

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
  createBanner: async (data: FormData) => {
    const response = await fetch(`${API_URL}/banners`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${getToken()}`
      },
      body: data
    });
    return response.json();
  },

  // Update banner
  updateBanner: async (id: string, data: FormData) => {
    const response = await fetch(`${API_URL}/banners/${id}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${getToken()}`
      },
      body: data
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
  },

  // Build Payload
  buildPayload: (data: Partial<BannerFormData>) => {
    const payload = new FormData();
    if (data.brandId) payload.append("brandId", data.brandId);
    if (data.title) payload.append("title", data.title);
    if (data.subtitle !== undefined) payload.append("subtitle", data.subtitle);
    if (data.description !== undefined) payload.append("description", data.description);
    if (data.image !== undefined) payload.append("image", data.image);
    if (data.mobileImage !== undefined) payload.append("mobileImage", data.mobileImage);
    if (data.link !== undefined) payload.append("link", data.link);
    if (data.buttonText !== undefined) payload.append("buttonText", data.buttonText);
    if (data.buttonColor !== undefined) payload.append("buttonColor", data.buttonColor);
    if (data.order !== undefined) payload.append("order", String(data.order));
    if (data.active !== undefined) payload.append("active", String(data.active));

    if (data.imageFile) {
      payload.append("imageFile", data.imageFile);
    }
    if (data.mobileImageFile) {
      payload.append("mobileImageFile", data.mobileImageFile);
    }

    return payload;
  }
};