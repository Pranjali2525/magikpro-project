export interface SiteSettings {
  freeShippingEnabled: boolean;
  freeShippingMinAmount: number;
  taxEnabled: boolean;
  taxRate: number;
  currency: string;
  currencySymbol: string;
  minOrderAmount?: number;
  maxOrderAmount?: number;
}

export interface SettingsResponse {
  success: boolean;
  settings: SiteSettings;
}