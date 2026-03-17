export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  originalPrice?: number;
  rating?: number | string;
  reviewCount?: number;
  images: string[];
  hoverImageIndex?: number;
  stock: number;
  ingredients?: string[];
  benefits?: string[];
  usageInstructions?: string;
  nutrition?: {
    calories: string;
    protein: string;
    fat: string;
    carbs: string;
  };
  category?: {
    id: string;
    name: string;
    slug: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface ProductPreview {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  originalPrice?: number;
  rating?: number | string;
  reviewCount?: number;
  images: string[];
  hoverImageIndex?: number;
  category?: {
    id: string;
    name: string;
    slug: string;
  };
  stock: number;
}

export interface ProductsResponse {
  status: 'success' | 'error';
  data?: {
    products: ProductPreview[];
    pagination: Pagination;
    filters: {
      categories: Category[];
    };
  };
}

export interface ProductResponse {
  status: 'success' | 'error';
  data?: {
    product: Product;
    relatedProducts: ProductPreview[];
  };
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  pages: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface ProductFilter {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}