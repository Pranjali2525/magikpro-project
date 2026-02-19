// types/dashboard.types.ts
export interface DashboardData {
  summary: {
    orders: {
      total: number;
      pending: number;
      delivered: number;
      revenue: number;
      averageValue: number;
    };
    products: {
      total: number;
      totalStock: number;
      averagePrice: number;
      outOfStock: number;
    };
    users: {
      total: number;
      active: number;
      newThisMonth: number;
    };
    blogs: {
      total: number;
    };
  };
  recent: {
    orders: RecentOrder[];
    users: RecentUser[];
  };
  charts: {
    revenueByBrand: RevenueByBrand[];
    orderStatus: OrderStatus[];
    topProducts: TopProduct[];
    productsByBrand: any[];
    usersByBrand: any[];
    ordersByBrand: any[];
    blogsByBrand: any[];
  };
  trends: TrendData[];
}

export interface RecentOrder {
  _id: string;
  orderNumber: string;
  brandId: {
    _id: string;
    name: string;
    slug: string;
    logo: string;
  };
  customer: {
    name: string;
  };
  totalAmount: number;
  paymentStatus: string;
  orderStatus: string;
  createdAt: string;
}

export interface RecentUser {
  _id: string;
  name: string;
  email: string;
  brand: string;
  isActive: boolean;
  createdAt: string;
}

export interface RevenueByBrand {
  _id: string;
  revenue: number;
  orders: number;
  brandName: string;
  brandLogo: string;
}

export interface OrderStatus {
  _id: string;
  count: number;
  revenue: number;
}

export interface TopProduct {
  _id: string;
  name: string;
  totalSold: number;
  revenue: number;
  product: any;
}

export interface TrendData {
  date: string;
  displayDate: string;
  orders: number;
  revenue: number;
  newUsers: number;
}