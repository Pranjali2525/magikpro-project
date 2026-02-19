// types/user.types.ts
export interface User {
  _id: string;
  name: string;
  email: string;
  role: "customer" | "admin" | "super_admin" | "manager" | "sales" | "support";
  brand: "magikpro" | "nutrinative";
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  orderStats?: {
    totalOrders: number;
    totalSpent: number;
  };
}

export interface UserStats {
 total: number;
  active: number;
  inactive: number;
  magikpro: number;
  nutrinative: number;
  
  byBrand: Array<{
    _id: string;
    count: number;
    active: number;
  }>;
  recent: User[];
  topCustomers: Array<{
    name: string;
    email: string;
    totalOrders: number;
    totalSpent: number;
  }>;
}

export interface UsersResponse {
  success: boolean;
  users: User[];
  stats: UserStats;
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}