import { Address } from './address';
import { CartItem } from './cart';

export interface OrderSummary {
  subtotal: number;
  tax: number;
  shippingCost: number;
  total: number;
}

export interface RazorpayOrder {
  id: string;
  amount: number;
  currency: string;
  key: string;
}

export interface CreateRazorpayOrderResponse {
  status: 'success' | 'error';
  data?: {
    razorpayOrder: RazorpayOrder;
    orderSummary: OrderSummary;
  };
  message?: string;
}

export interface PlaceOrderInput {
  addressId: string;
  paymentMethod: 'razorpay' | 'cod';
  notes?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customer: {
    name: string;
    phone: string;
    email: string;
    address: string;
  };
  items: CartItem[];
  subtotal: number;
  tax: number;
  shippingCost: number;
  discount: number;
  totalAmount: number;
  paymentStatus: 'pending' | 'paid' | 'failed';
  paymentMethod: 'razorpay' | 'cash';
  orderStatus: string;
  createdAt: string;
}

export interface PlaceOrderResponse {
  status: 'success' | 'error';
  message?: string;
  data?: {
    order: Order;
    payment?: {
      id: string;
      method: string;
      bank?: string;
    };
  };
}

export interface VerifyPaymentInput {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
  orderId?: string;
}