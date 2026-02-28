import { Request } from 'express';

export interface AuthRequest<
  P = {}, 
  ResBody = any, 
  ReqBody = any, 
  ReqQuery = any
> extends Request<P, ResBody, ReqBody, ReqQuery> {
  user?: {
    id: string;
    role: string;
    brand: string;
    email?: string;
  };
  brand?: {
    id: string;
    slug: string;
    name: string;
  };
}


export interface WishlistItem {
  productId: string;
  addedAt: string;
  productSnapshot: {
    name: string;
    slug: string;
    price: number;
    image: string;
    inStock: boolean;
  };
}

export interface WishlistResponse {
  id: string;
  userId: string;
  brand: string;
  items: WishlistItem[];
  totalItems: number;
  createdAt: string;
  updatedAt: string;
}

export interface AddToWishlistInput {
  productId: string;
}

export interface WishlistApiResponse {
  status: 'success' | 'error';
  message?: string;
  data?: {
    wishlist: WishlistResponse;
  };
}