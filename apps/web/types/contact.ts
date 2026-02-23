export type ContactFormData = {
  name: string;
  email: string;
  phone: string;
  city?: string;
  state?: string;
  country?: string;
  pincode?: string;
  message: string;
};

export type DistributorFormData = {
  name: string;
  email: string;
  phone: string;
  city: string;
  state: string;
  businessName: string;
  businessType: string;
  annualTurnover?: string;
  existingBrands?: string;
  message?: string;
};

export type CallbackFormData = {
  name: string;
  phone: string;
  message?: string;
};

export type ContactFormResponse = {
  success: boolean;
  message: string;
  leadId?: string;
};

export type BusinessType = 
  | "retailer"
  | "wholesaler"
  | "distributor"
  | "ecommerce"
  | "other";

export const BUSINESS_TYPES: BusinessType[] = [
  "retailer",
  "wholesaler",
  "distributor",
  "ecommerce",
  "other"
];