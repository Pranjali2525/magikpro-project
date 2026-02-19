export interface Category {
  _id: string;
  brandId: {
    _id: string;
    name: string;
    slug: string;
  };
  name: string;
}

export interface CategoryFormData {
  brandId: string;
  name: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  categories?: T[];
  category?: T;
}