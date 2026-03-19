import { Lead } from "../types/lead.types";
const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/admin`;

const getToken = () => {
  return localStorage.getItem("token") || document.cookie.replace(/(?:(?:^|.*;\s*)adminToken\s*\=\s*([^;]*).*$)|^.*$/, "$1");
};

export const leadService = {
  // Get all leads with filters
  getLeads: async (params?: {
    brandId?: string;
    status?: string;
    type?: string;
    search?: string;
    page?: number;
    limit?: number;
  }) => {
    const queryParams = new URLSearchParams();
    if (params?.brandId) queryParams.append("brandId", params.brandId);
    if (params?.status) queryParams.append("status", params.status);
    if (params?.type) queryParams.append("type", params.type);
    if (params?.search) queryParams.append("search", params.search);
    if (params?.page) queryParams.append("page", params.page.toString());
    if (params?.limit) queryParams.append("limit", params.limit.toString());

    const url = `${API_URL}/leads${queryParams.toString() ? `?${queryParams}` : ""}`;
    
    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    });
    return response.json();
  },

  // Get single lead
  getLead: async (id: string) => {
    const response = await fetch(`${API_URL}/leads/${id}`, {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    });
    return response.json();
  },

  // Update lead status
  updateLeadStatus: async (id: string, status: string) => {
    const response = await fetch(`${API_URL}/leads/${id}/status`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify({ status })
    });
    return response.json();
  },

  // Assign lead to staff
  assignLead: async (id: string, userId: string) => {
    const response = await fetch(`${API_URL}/leads/${id}/assign`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify({ userId })
    });
    return response.json();
  },

  // Add note to lead
  addNote: async (id: string, text: string) => {
    const response = await fetch(`${API_URL}/leads/${id}/notes`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify({ text })
    });
    return response.json();
  },

  // Update lead
  updateLead: async (id: string, data: Partial<Lead>) => {
    const response = await fetch(`${API_URL}/leads/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify(data)
    });
    return response.json();
  },

  // Convert lead to customer
  convertLead: async (id: string) => {
    const response = await fetch(`${API_URL}/leads/${id}/convert`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    });
    return response.json();
  },

  // Set follow-up date
  setFollowUp: async (id: string, nextFollowUp: string) => {
    const response = await fetch(`${API_URL}/leads/${id}/followup`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify({ nextFollowUp })
    });
    return response.json();
  },

  // Delete lead
  deleteLead: async (id: string) => {
    const response = await fetch(`${API_URL}/leads/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    });
    return response.json();
  },

  // Export leads to CSV
  exportLeads: async (params?: { brandId?: string; status?: string }) => {
    const queryParams = new URLSearchParams();
    if (params?.brandId) queryParams.append("brandId", params.brandId);
    if (params?.status) queryParams.append("status", params.status);

    const response = await fetch(`${API_URL}/leads/export/csv?${queryParams}`, {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    });
    return response.blob();
  },

  // Get lead stats
  getLeadStats: async (brandId?: string) => {
    const url = brandId ? `${API_URL}/leads/stats?brandId=${brandId}` : `${API_URL}/leads/stats`;
    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    });
    return response.json();
  },

  importLeads: async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch(`${API_URL}/leads/import`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${getToken()}`
      },
      body: formData
    });
    return response.json();
  },

  // Download sample CSV template
  downloadSampleCSV: async () => {
    const response = await fetch(`${API_URL}/leads/sample-csv`, {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    });
    return response.blob();
  }
};