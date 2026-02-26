import { Request } from 'express';

export interface AuthRequest<
  P = {}, 
  ResBody = any, 
  ReqBody = any, 
  ReqQuery = qs.ParsedQs
> extends Request<P, ResBody, ReqBody, ReqQuery> {
  user?: {
    id: string;
    role: string;
    brand: string;
  };
}

export interface CartItemInput {
  productId: string;
  quantity: number;
}

export interface UpdateCartItemInput {
  quantity: number;
}

export interface CartItemResponse {
  productId: string;
  quantity: number;
  price: number;
  name: string;
  image: string;
}

export interface CartResponse {
  id: string;
  userId: string;
  brand: string;
  items: CartItemResponse[];
  totalItems: number;
  subtotal: number;
  createdAt: string;
  updatedAt: string;
}

export interface AddToCartResponse {
  status: 'success' | 'error';
  message?: string;
  data?: {
    cart: CartResponse;
  };
}

export interface GetCartResponse {
  status: 'success' | 'error';
  message?: string;
  data?: {
    cart: CartResponse;
  };
}