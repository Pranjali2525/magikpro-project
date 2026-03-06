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

export interface CreateOrderInput {
  addressId: string;
  paymentMethod: 'razorpay' | 'cod';
  notes?: string;
}

export interface RazorpayOrderInput {
  amount: number;
  currency: string;
  receipt: string;
}

export interface VerifyPaymentInput {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
  orderId: string;
  appliedPromo?: {
    code: string;
    discountAmount: number;
  };
}

export interface OrderResponse {
  id: string;
  orderNumber: string;
  customer: {
    name: string;
    phone: string;
    email: string;
    address: string;
  };
  items: Array<{
    productId: string;
    name: string;
    quantity: number;
    price: number;
    total: number;
  }>;
  subtotal: number;
  tax: number;
  shippingCost: number;
  discount: number;
  totalAmount: number;
  paymentStatus: string;
  paymentMethod: string;
  orderStatus: string;
  createdAt: string;
}

export interface RazorpayOrderResponse {
  id: string;
  amount: number;
  currency: string;
  receipt: string;
  status: string;
}