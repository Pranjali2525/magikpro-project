// types/banner.types.ts
export interface Banner {
  _id: string;
  brandId: {
    _id: string;
    name: string;
    slug: string;
    logo?: string;
    primaryColor?: string;
  };
  title: string;
  subtitle?: string;
  description?: string;
  image: string;
  mobileImage?: string;
  link?: string;
  buttonText: string;
  buttonColor: string;
  order: number;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface BannerFormData {
  brandId: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  mobileImage: string;
  imageFile?: File | null;
  mobileImageFile?: File | null;
  link: string;
  buttonText: string;
  buttonColor: string;
  order: number;
  active: boolean;
}

export interface ApiResponse<T> {
  status: 'success' | 'error';
  message?: string;
  data?: T;
}