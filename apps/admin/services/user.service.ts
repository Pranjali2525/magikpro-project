// services/user.service.ts
import { User } from "../types/user.types";

const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/admin`;

const getToken = () => {
  return localStorage.getItem("token") || document.cookie.replace(/(?:(?:^|.*;\s*)adminToken\s*\=\s*([^;]*).*$)|^.*$/, "$1");
};

export const userService = {
  // Get all users with filters
  getUsers: async (params?: {
    brand?: string;
    status?: string;
    search?: string;
    page?: number;
    limit?: number;
  }) => {
    const queryParams = new URLSearchParams();
    if (params?.brand) queryParams.append("brand", params.brand);
    if (params?.status) queryParams.append("status", params.status);
    if (params?.search) queryParams.append("search", params.search);
    if (params?.page) queryParams.append("page", params.page.toString());
    if (params?.limit) queryParams.append("limit", params.limit.toString());

    const url = `${API_URL}/users${queryParams.toString() ? `?${queryParams}` : ""}`;
    
    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    });
    return response.json();
  },

  // Get single user
  getUser: async (id: string) => {
    const response = await fetch(`${API_URL}/users/${id}`, {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    });
    return response.json();
  },

  // Update user
  updateUser: async (id: string, data: Partial<User>) => {
    const response = await fetch(`${API_URL}/users/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify(data)
    });
    return response.json();
  },

  // Toggle user status
  toggleUserStatus: async (id: string) => {
    const response = await fetch(`${API_URL}/users/${id}/toggle-status`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    });
    return response.json();
  },

  // Delete user
  deleteUser: async (id: string) => {
    const response = await fetch(`${API_URL}/users/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    });
    return response.json();
  },

  // Get user stats
  getUserStats: async () => {
    const response = await fetch(`${API_URL}/users/stats`, {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    });
    return response.json();
  }
};