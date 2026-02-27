export interface OrderItem {
  productId: string;
  name: string;
  slug: string;
  quantity: number;
  price: number;
  total: number;
  image?: string | null;
}

export interface Order {
  id: string;
  orderNumber: string;
  customer: {
    name: string;
    phone: string;
    email: string;
    address: string;
    city?: string;
    state?: string;
    pincode?: string;
  };
  items: OrderItem[];
  subtotal: number;
  tax: number;
  shippingCost: number;
  discount: number;
  totalAmount: number;
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  paymentMethod: 'cash' | 'card' | 'upi' | 'bank_transfer' | 'razorpay';
  orderStatus: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'returned';
  trackingNumber?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface OrdersResponse {
  status: 'success' | 'error';
  data?: {
    orders: Order[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      pages: number;
    };
    stats: {
      pending: number;
      processing: number;
      shipped: number;
      delivered: number;
      cancelled: number;
      returned: number;
      total: number;
    };
  };
  message?: string;
}

export interface OrderResponse {
  status: 'success' | 'error';
  data?: {
    order: Order;
  };
  message?: string;
}

export interface TrackOrderResponse {
  status: 'success' | 'error';
  data?: {
    orderNumber: string;
    currentStatus: string;
    estimatedDelivery: string;
    trackingNumber?: string;
    statusHistory: Array<{
      status: string;
      date: string | null;
      completed: boolean;
      description: string;
    }>;
  };
  message?: string;
}

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'returned';