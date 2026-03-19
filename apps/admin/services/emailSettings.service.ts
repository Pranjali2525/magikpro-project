const API_URL = process.env.NEXT_PUBLIC_API_URL;

const getToken = () => {
  return localStorage.getItem("token") || document.cookie.replace(/(?:(?:^|.*;\s*)adminToken\s*\=\s*([^;]*).*$)|^.*$/, "$1");
};

export const emailSettingsService = {
  // Get email settings for a brand
  getEmailSettings: async (brandId: string) => {
    const response = await fetch(`${API_URL}/admin/email-settings/${brandId}`, {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    });
    return response.json();
  },

  // Update email configuration
  updateEmailConfig: async (brandId: string, config: any) => {
    const response = await fetch(`${API_URL}/admin/email-settings/${brandId}/config`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify(config)
    });
    return response.json();
  },

  // Test email configuration
  testEmailConfig: async (brandId: string, testEmail: string, brand: string) => {
    const response = await fetch(`${API_URL}/admin/email-settings/${brandId}/test`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`,
        'x-brand': brand
      },
      body: JSON.stringify({ testEmail })
    });
    return response.json();
  }
};