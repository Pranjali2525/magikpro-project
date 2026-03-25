export interface Brand {
  _id: string;
  id: string;
  name: string;
  slug: string;
  logo: string | null;
  primaryColor: string | null;
  secondaryColor: string | null;
  email: string | null;
  phone: string | null;
  address: string | null;
  domain: string;
  createdAt: string;
  about: {
    title: string;
    description: string;
    mission: string;
    vision: string;
    story: string;
    values: string[];
    team: TeamMember[];
    stats: BrandStats;
  };
}

export interface TeamMember {
  name: string;
  role: string;
  image: string | null;
}

export interface BrandStats {
  founded: string;
  customers: string;
  products: string;
  employees: string;
}

export interface BrandResponse {
  status: 'success' | 'error';
  message?: string;
  data?: {
    brand: Brand;
  };
}