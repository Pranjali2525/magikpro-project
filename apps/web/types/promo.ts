export interface PromoValidationRequest {
  code: string;
  cartTotal: number;
  userId?: string;
}

export interface PromoValidationResponse {
  success: boolean;
  message: string;
  data?: {
    code: string;
    discountType: 'percentage' | 'fixed';
    discountValue: number;
    discountAmount: number;
    finalTotal: number;
  };
}

export interface ActivePromo {
  code: string;
  description?: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minOrderValue?: number;
  endDate: string;
}