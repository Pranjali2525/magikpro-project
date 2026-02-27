'use client';

import { useState, useEffect, useCallback } from 'react';
import { ordersApi } from '../api/orders';
import { Order, OrderStatus } from '../../types/orders';
import { useAuth } from '../context/AuthContext';

export function useOrders(initialPage: number = 1) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [stats, setStats] = useState({
    pending: 0,
    processing: 0,
    shipped: 0,
    delivered: 0,
    cancelled: 0,
    returned: 0,
    total: 0,
  });
  const [pagination, setPagination] = useState({
    page: initialPage,
    limit: 10,
    total: 0,
    pages: 1,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<OrderStatus | 'all'>('all');
  const { brand } = useAuth();

  const fetchOrders = useCallback(async (page: number = pagination.page) => {
    try {
      setIsLoading(true);
      setError(null);
      
      const response = await ordersApi.getUserOrders(brand, page, pagination.limit);
      
      if (response.status === 'success' && response.data) {
        setOrders(response.data.orders);
        setStats(response.data.stats);
        setPagination(response.data.pagination);
      } else {
        setError(response.message || 'Failed to fetch orders');
      }
    } catch (err: any) {
      setError(err.message || 'Failed to fetch orders');
    } finally {
      setIsLoading(false);
    }
  }, [brand, pagination.limit]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const handlePageChange = (newPage: number) => {
    setPagination(prev => ({ ...prev, page: newPage }));
    fetchOrders(newPage);
  };

  const cancelOrder = async (orderId: string) => {
    try {
      const response = await ordersApi.cancelOrder(orderId, brand);
      
      if (response.status === 'success') {
        // Refresh orders after cancellation
        await fetchOrders(pagination.page);
        return { success: true, message: response.message };
      } else {
        return { success: false, message: response.message };
      }
    } catch (err: any) {
      return { success: false, message: err.message };
    }
  };

  // Filter orders by status
  const filteredOrders = selectedStatus === 'all' 
    ? orders 
    : orders.filter(order => order.orderStatus === selectedStatus);

  return {
    orders: filteredOrders,
    allOrders: orders,
    stats,
    pagination,
    isLoading,
    error,
    selectedStatus,
    setSelectedStatus,
    handlePageChange,
    cancelOrder,
    refreshOrders: fetchOrders,
  };
}