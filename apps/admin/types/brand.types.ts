export interface Brand {
  _id: string;
  name: string;
  slug: string;
  domain: string;
  logo?: string;
  primaryColor?: string;
  secondaryColor?: string;
  email?: string;
  phone?: string;
  address?: string;
  createdAt: string;
  updatedAt: string;
}

export interface BrandFormData {
  name: string;
  slug: string;
  domain: string;
  logo: string;
  primaryColor: string;
  secondaryColor: string;
  email: string;
  phone: string;
  address: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  brands?: T[];
  brand?: T;
}