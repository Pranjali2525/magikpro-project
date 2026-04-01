import { Order } from "../types/order.types";
const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/admin`;

const getToken = () => {
  return localStorage.getItem("token") || document.cookie.replace(/(?:(?:^|.*;\s*)adminToken\s*\=\s*([^;]*).*$)|^.*$/, "$1");
};

export const orderService = {
  // Get all orders with filters
  getOrders: async (params?: {
    brandId?: string;
    status?: string;
    paymentStatus?: string;
    search?: string;
    page?: number;
    limit?: number;
  }) => {
    const queryParams = new URLSearchParams();
    if (params?.brandId) queryParams.append("brandId", params.brandId);
    if (params?.status) queryParams.append("status", params.status);
    if (params?.paymentStatus) queryParams.append("paymentStatus", params.paymentStatus);
    if (params?.search) queryParams.append("search", params.search);
    if (params?.page) queryParams.append("page", params.page.toString());
    if (params?.limit) queryParams.append("limit", params.limit.toString());

    const url = `${API_URL}/orders${queryParams.toString() ? `?${queryParams}` : ""}`;
    
    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    });
    return response.json();
  },

  // Get single order
  getOrder: async (id: string) => {
    const response = await fetch(`${API_URL}/orders/${id}`, {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    });
    return response.json();
  },

  // Update order status
  updateOrderStatus: async (id: string, data: {
    orderStatus?: string;
    paymentStatus?: string;
    trackingNumber?: string;
    notes?: string;
  }) => {
    const response = await fetch(`${API_URL}/orders/${id}/status`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify(data)
    });
    return response.json();
  },

  // Update entire order
  updateOrder: async (id: string, data: Partial<Order>) => {
    const response = await fetch(`${API_URL}/orders/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify(data)
    });
    return response.json();
  },

  // Delete order
  deleteOrder: async (id: string) => {
    const response = await fetch(`${API_URL}/orders/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    });
    return response.json();
  },

  // Get order statistics
  getOrderStats: async (brandId?: string) => {
    const url = brandId 
      ? `${API_URL}/orders/stats?brandId=${brandId}`
      : `${API_URL}/orders/stats`;
    
    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    });
    return response.json();
  },

  getProductsByBrand: async (brandId: string) => {
  const response = await fetch(`${API_URL}/products?brandId=${brandId}&limit=1000`, {
    headers: { Authorization: `Bearer ${getToken()}` }
  });
  return response.json();
},

createOrder: async (orderData: any) => {
  const response = await fetch(`${API_URL}/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`
    },
    body: JSON.stringify(orderData)
  });
  return response.json();
},
};