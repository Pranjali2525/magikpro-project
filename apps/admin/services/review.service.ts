const API_URL = process.env.NEXT_PUBLIC_API_URL;

const getToken = () => {
  return localStorage.getItem("token") || document.cookie.replace(/(?:(?:^|.*;\s*)adminToken\s*\=\s*([^;]*).*$)|^.*$/, "$1");
};

export const reviewService = {
  getReviews: async (brandId: string, page = 1, limit = 10, search = '') => {
    const response = await fetch(`${API_URL}/admin/reviews?brandId=${brandId}&page=${page}&limit=${limit}&search=${encodeURIComponent(search)}`, {
      headers: { Authorization: `Bearer ${getToken()}` }
    });
    return response.json();
  },
  deleteReview: async (reviewId: string, brandId: string) => {
    const response = await fetch(`${API_URL}/admin/reviews/${reviewId}?brandId=${brandId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${getToken()}` }
    });
    return response.json();
  },
  updateTopOrder: async (reviewId: string, brandId: string, topReviewOrder: number | null) => {
    const response = await fetch(`${API_URL}/admin/reviews/${reviewId}/top`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify({ brandId, topReviewOrder })
    });
    return response.json();
  }
};
