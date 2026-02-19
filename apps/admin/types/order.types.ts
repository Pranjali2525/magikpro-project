export interface Order {
  _id: string;
  brandId: {
    _id: string;
    name: string;
    slug: string;
    logo?: string;
  };
  orderNumber: string;
  customer: {
    name: string;
    phone: string;
    email: string;
    address: string;
    city?: string;
    state?: string;
    pincode?: string;
    country?: string;
  };
  items: Array<{
    productId: {
      _id: string;
      name: string;
      images?: string[];
    };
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
  paymentStatus: "pending" | "paid" | "failed" | "refunded";
  paymentMethod?: "cash" | "card" | "upi" | "bank_transfer";
  orderStatus: "pending" | "processing" | "shipped" | "delivered" | "cancelled" | "returned";
  trackingNumber?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface OrdersResponse {
  success: boolean;
  orders: Order[];
  stats: {
    totalRevenue: number;
    averageOrderValue: number;
    totalOrders: number;
  };
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export interface OrderStats {
  overview: {
    totalOrders: number;
    totalRevenue: number;
    averageOrderValue: number;
  };
  byStatus: Array<{
    _id: string;
    count: number;
    revenue: number;
  }>;
  byPaymentStatus: Array<{
    _id: string;
    count: number;
  }>;
  recentOrders: Array<{
    orderNumber: string;
    totalAmount: number;
    orderStatus: string;
    paymentStatus: string;
    createdAt: string;
    customer: { name: string };
  }>;
}