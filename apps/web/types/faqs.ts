export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: 'general' | 'orders' | 'shipping' | 'returns' | 'payment' | 'products';
  order: number;
  active: boolean;
}

export interface FAQCategorys {
  id: string;
  name: string;
  slug: string;
  icon?: string;
  count: number;
}

export interface FAQsResponse {
  status: 'success' | 'error';
  data?: {
    faqs: FAQ[];
    categories: FAQCategorys[];
  };
  message?: string;
}