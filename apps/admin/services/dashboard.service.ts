// services/dashboard.service.ts
const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/admin`;

const getToken = () => {
  return localStorage.getItem("token") || document.cookie.replace(/(?:(?:^|.*;\s*)adminToken\s*\=\s*([^;]*).*$)|^.*$/, "$1");
};

export const dashboardService = {
  // Get complete dashboard data
  getDashboardData: async () => {
    const response = await fetch(`${API_URL}/dashboard`, {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    });
    return response.json();
  },

  // Get quick stats
  getQuickStats: async () => {
    const response = await fetch(`${API_URL}/dashboard/quick-stats`, {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    });
    return response.json();
  }
};