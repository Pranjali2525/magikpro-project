"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { orderService } from "@/services/order.service";
import { brandService } from "@/services/brand.service";
import { Order, OrderStats } from "@/types/order.types";
import { Brand } from "@/types/brand.types";

interface OrderContextType {
  orders: Order[];
  brands: Brand[];
  stats: OrderStats | null;
  selectedBrand: Brand | null;
  loading: boolean;
  error: string | null;
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
  goToPage: (page: number) => void;
  setPageSize: (size: number) => void;
  fetchOrders: (brandId?: string, page?: number) => Promise<void>;
  fetchBrands: () => Promise<void>;
  setSelectedBrand: (brand: Brand | null) => void;
  updateOrderStatus: (id: string, data: any) => Promise<boolean>;
  deleteOrder: (id: string) => Promise<boolean>;
  searchOrders: (term: string) => void;
  filterByStatus: (status: string) => void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [stats, setStats] = useState<OrderStats | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<Brand | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    pages: 0
  });

  const goToPage = (page: number) => {
  if (selectedBrand) {
    fetchOrders(selectedBrand._id, page);
  } else {
    fetchOrders(undefined, page);
  }
};

const setPageSize = (size: number) => {
  setPagination(prev => ({ ...prev, limit: size, page: 1 }));
  if (selectedBrand) {
    fetchOrders(selectedBrand._id, 1);
  } else {
    fetchOrders(undefined, 1);
  }
};


  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  useEffect(() => {
    fetchBrands();
  }, []);

  useEffect(() => {
    if (selectedBrand) {
      fetchOrders(selectedBrand._id);
      fetchStats(selectedBrand._id);
    } else {
      fetchOrders();
      fetchStats();
    }
  }, [selectedBrand, searchTerm, statusFilter]);

  const fetchBrands = async () => {
    try {
      const response = await brandService.getBrands();
      if (response.success) {
        setBrands(response.brands);
      }
    } catch (error) {
      console.error("Error fetching brands:", error);
    }
  };

  const fetchOrders = async (brandId?: string, page: number = 1) => {
    setLoading(true);
    try {
      const response = await orderService.getOrders({
        brandId,
        search: searchTerm || undefined,
        status: statusFilter || undefined,
        page,
        limit: pagination.limit
      });

      if (response.success) {
        setOrders(response.orders);
        setPagination(response.pagination);
      } else {
        setError(response.message || "Failed to fetch orders");
      }
    } catch (error) {
      setError("Error fetching orders");
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async (brandId?: string) => {
    try {
      const response = await orderService.getOrderStats(brandId);
      if (response.success) {
        setStats(response.stats);
      }
    } catch (error) {
      console.error("Error fetching stats:", error);
    }
  };

  const updateOrderStatus = async (id: string, data: any): Promise<boolean> => {
    setLoading(true);
    try {
      const response = await orderService.updateOrderStatus(id, data);
      if (response.success) {
        if (selectedBrand) {
          await fetchOrders(selectedBrand._id);
        } else {
          await fetchOrders();
        }
        return true;
      } else {
        setError(response.message || "Failed to update order");
        return false;
      }
    } catch (error) {
      setError("Error updating order");
      console.error("Error updating order:", error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const deleteOrder = async (id: string): Promise<boolean> => {
    // if (!confirm("Are you sure you want to delete this order?")) return false;
    
    setLoading(true);
    try {
      const response = await orderService.deleteOrder(id);
      if (response.success) {
        if (selectedBrand) {
          await fetchOrders(selectedBrand._id);
        } else {
          await fetchOrders();
        }
        return true;
      } else {
        setError(response.message || "Failed to delete order");
        return false;
      }
    } catch (error) {
      setError("Error deleting order");
      console.error("Error deleting order:", error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const searchOrders = (term: string) => {
    setSearchTerm(term);
  };

  const filterByStatus = (status: string) => {
    setStatusFilter(status);
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        brands,
        stats,
        selectedBrand,
        loading,
        error,
        pagination,
        goToPage,
        setPageSize,
        fetchOrders,
        fetchBrands,
        setSelectedBrand,
        updateOrderStatus,
        deleteOrder,
        searchOrders,
        filterByStatus
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders() {
  const context = useContext(OrderContext);
  if (context === undefined) {
    throw new Error("useOrders must be used within an OrderProvider");
  }
  return context;
}