// types/promo.types.ts
export interface PromoCode {
  _id: string;
  brandId: {
    _id: string;
    name: string;
    slug: string;
    logo?: string;
  };
  code: string;
  description?: string;
  discountType: "percentage" | "fixed";
  discountValue: number;
  minOrderValue?: number;
  maxDiscountAmount?: number;
  startDate: string;
  endDate: string;
  usageLimit?: number;
  usedCount: number;
  perUserLimit: number;
  applicableProducts?: string[];
  applicableCategories?: string[];
  excludeProducts?: string[];
  status: "active" | "inactive" | "expired";
  createdBy: {
    _id: string;
    name: string;
    email: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface Announcement {
  _id: string;
  brandId: {
    _id: string;
    name: string;
    slug: string;
    logo?: string;
  };
  message: string;
  link?: string;
  backgroundColor: string;
  textColor: string;
  displayOrder: number;
  isActive: boolean;
  startDate?: string;
  endDate?: string;
  isMarquee: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface SiteSettings {
  brandId: string;
  freeShippingEnabled: boolean;
  freeShippingMinAmount: number;
  taxEnabled: boolean;
  taxRate: number;
  currency: string;
  currencySymbol: string;
  minOrderAmount?: number;
  maxOrderAmount?: number;
}

export interface PromoFormData {
  brandId: string;
  code: string;
  description: string;
  discountType: "percentage" | "fixed";
  discountValue: number;
  minOrderValue: number;
  maxDiscountAmount?: number;
  startDate: string;
  endDate: string;
  usageLimit?: number;
  perUserLimit: number;
  status: "active" | "inactive";
}