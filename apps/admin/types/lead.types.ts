export interface Lead {
  _id: string;
  brandId: {
    _id: string;
    name: string;
    slug: string;
    logo?: string;
  };
  type: "distributor" | "contact" | "callback" | "newsletter";
  name: string;
  email: string;
  phone: string;
  city?: string;
  state?: string;
  country?: string;
  pincode?: string;
  businessName?: string;
  businessType?: string;
  annualTurnover?: string;
  existingBrands?: string[];
  message: string;
  status: "new" | "contacted" | "qualified" | "converted" | "lost";
  assignedTo?: {
    _id: string;
    name: string;
    email: string;
  };
  notes: Array<{
    text: string;
    addedBy: {
      _id: string;
      name: string;
      email: string;
    };
    addedAt: string;
  }>;
  contactedAt?: string;
  nextFollowUp?: string;
  source: string;
  userAgent?: string;
  ipAddress?: string;
  convertedToUser?: {
    _id: string;
    name: string;
    email: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface LeadStats {
  byStatus: Array<{ _id: string; count: number }>;
  byType: Array<{ _id: string; count: number }>;
  byBrand: Array<{ _id: string; count: number }>;
  overview: Array<{
    total: number;
    new: number;
    contacted: number;
    qualified: number;
    converted: number;
    lost: number;
  }>;
}

export interface LeadsResponse {
  success: boolean;
  leads: Lead[];
  stats: LeadStats;
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}