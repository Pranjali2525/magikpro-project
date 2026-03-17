export interface Banner {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  image: string;
  mobileImage?: string;
  link?: string;
  buttonText: string;
  buttonColor: string;
}

export interface BrandIntro {
  title: string;
  description: string;
  image?: string;
  yearsInBusiness: number;
  customers: string;
  products: number;
}

export interface FeaturedProduct {
  id: string;
  name: string;
  slug: string;
  price: number;
  originalPrice?: number;
  images: string[];
  hoverImageIndex?: number;
  description: string;
  stock: number;
  category?: {
    id: string;
    name: string;
    slug: string;
  };
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  productCount: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role?: string;
  content: string;
  rating: number;
  avatar?: string;
}

export interface HomeData {
  brand: {
    id: string;
    name: string;
    slug: string;
    logo?: string;
    primaryColor: string;
    secondaryColor: string;
  };
  banners: Banner[];
  brandIntro: BrandIntro;
  featuredProducts: FeaturedProduct[];
  categories: Category[];
  testimonials: Testimonial[];
  stats: {
    products: number;
    categories: number;
    activeBanners: number;
  };
}

export interface HomeResponse {
  status: 'success' | 'error';
  data?: HomeData;
  message?: string;
}