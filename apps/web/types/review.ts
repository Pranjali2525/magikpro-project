export interface ProductReview {
  id: string;
  userId?: string;
  userName: string;
  rating: number;
  title?: string;
  comment: string;
  createdAt: string;
  updatedAt: string;
}

export interface ReviewSummary {
  rating: number;
  reviewCount: number;
}

export interface ProductReviewsResponse {
  status: 'success' | 'error';
  message?: string;
  data?: {
    summary: ReviewSummary;
    reviews: ProductReview[];
  };
}

export interface SubmitReviewInput {
  rating: number;
  title?: string;
  comment: string;
}

export interface SubmitReviewResponse {
  status: 'success' | 'error';
  message?: string;
  data?: {
    summary: ReviewSummary;
    review: ProductReview;
  };
}
