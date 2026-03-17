export interface Product {
  _id: string;
  brandId: {
    _id: string;
    name: string;
    slug: string;
    logo?: string;
  };
  name: string;
  slug: string;
  description: string;
  categoryId?: {
    _id: string;
    name: string;
  };
  price: number;
  originalPrice?: number;
  stock: number;
  images: string[];
  hoverImageIndex?: number;
  ingredients?: string[];
  benefits?: string[];
  usageInstructions?: string;
  nutrition?: {
    calories?: string;
    protein?: string;
    fat?: string;
    carbs?: string;
  };
  rating?: number;
  reviewCount?: number;
  seo?: {
    title?: string;
    description?: string;
    keywords?: string[];
  };
  createdAt: string;
  updatedAt: string;
}

export interface Brand {
  _id: string;
  name: string;
  slug: string;
  logo?: string;
}

export interface Category {
  _id: string;
  brandId: string;
  name: string;
}

export interface ProductFormData {
  brandId: string;
  name: string;
  description: string;
  categoryId?: string;
  price: number;
  originalPrice?: number;
  stock: number;
  images: string[];
  hoverImageIndex?: number;
  ingredients: string[];
  benefits: string[];
  usageInstructions?: string;
  nutrition: {
    calories: string;
    protein: string;
    fat: string;
    carbs: string;
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  products?: Product[];
  product?: Product;
  brands?: Brand[];
  categories?: Category[];
}