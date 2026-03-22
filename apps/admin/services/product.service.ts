const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

const getToken = () => {
  return localStorage.getItem("token") || document.cookie.replace(/(?:(?:^|.*;\s*)adminToken\s*\=\s*([^;]*).*$)|^.*$/, "$1");
};

export const productService = {
  // Get all products with filters
  getProducts: async (brandId?: string, categoryId?: string, search?: string) => {
    let url = `${API_URL}/admin/products?`;
    if (brandId) url += `brandId=${brandId}&`;
    if (categoryId) url += `categoryId=${categoryId}&`;
    if (search) url += `search=${search}&`;
    
    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    });

    console.log(response.json);

    return response.json();
  },

  // Get products by brand
  getProductsByBrand: async (brandId: string) => {
    const response = await fetch(`${API_URL}/admin/products/brand/${brandId}`, {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    });
    return response.json();
  },

  // Get single product
  getProduct: async (id: string) => {
    const response = await fetch(`${API_URL}/admin/products/${id}`, {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    });
    return response.json();
  },

  // Create product
  createProduct: async (productData: any) => {
  const response = await fetch(`${API_URL}/admin/products`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${getToken()}`
    },
    body: productData 
  });

  return response.json();
},

  // Update product
  updateProduct: async (id: string, productData: any) => {
    const isFormData = typeof FormData !== "undefined" && productData instanceof FormData;
    const response = await fetch(`${API_URL}/admin/products/${id}`, {
      method: "PUT",
      headers: isFormData
        ? {
            Authorization: `Bearer ${getToken()}`
          }
        : {
            "Content-Type": "application/json",
            Authorization: `Bearer ${getToken()}`
          },
      body: isFormData ? productData : JSON.stringify(productData)
    });
    return response.json();
  },

  // Delete product
  deleteProduct: async (id: string) => {
    const response = await fetch(`${API_URL}/admin/products/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    });
    return response.json();
  }
};

// Brand APIs
export const brandService = {
  getBrands: async () => {
    const response = await fetch(`${API_URL}/brands`, {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    });
    return response.json();
  }
};

// Category APIs
export const categoryService = {
  getCategories: async (brandId?: string) => {
    let url = `${API_URL}/categories`;
    if (brandId) url += `?brandId=${brandId}`;
    
    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    });
    return response.json();
  }
};