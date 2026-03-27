export interface Blog {
  _id: string;
  brandId: {
    _id: string;
    name: string;
    slug: string;
    logo?: string;
  };
  title: string;
  slug: string;
  content: string;
  featuredImage: string;
  featuredImages?: string[];
  seo: {
    title: string;
    description: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface BlogFormData {
  brandId: string;
  title: string;
  content: string;
  featuredImage: string;
  featuredImages: string[];
  featuredImageFile?: File | null;
  seo: {
    title: string;
    description: string;
  };
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  blogs?: T[];
  blog?: T;
}