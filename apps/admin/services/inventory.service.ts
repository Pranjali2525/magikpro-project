const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/inventory`;

const getToken = () => localStorage.getItem("token");

export const inventoryService = {
  getAll: async (search = "", brand = "") => {
  const res = await fetch(
    `${API_URL}?search=${search}&brand=${brand}`,
    {
      headers: { Authorization: `Bearer ${getToken()}` }
    }
  );
  return res.json();
},

  create: async (data: any) => {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify(data)
    });
    return res.json();
  },

  update: async (id: string, data: any) => {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify(data)
    });
    return res.json();
  },

  delete: async (id: string) => {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${getToken()}` }
    });
    return res.json();
  },

  adjustStock: async (id: string, type: "add" | "remove", quantity: number) => {
    const res = await fetch(`${API_URL}/${id}/stock`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify({ type, quantity })
    });
    return res.json();
  }
};