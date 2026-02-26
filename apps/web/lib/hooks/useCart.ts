'use client';

import { useState, useEffect, useCallback } from 'react';
import { Cart, CartItem } from '../../types/cart';
import { cartApi } from '../../lib/api/cart';
import { useAuth } from '../../lib/context/AuthContext';

export function useCart() {
  const [cart, setCart] = useState<Cart | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { brand, isAuthenticated } = useAuth();

  const fetchCart = useCallback(async () => {
    if (!isAuthenticated) {
      setCart(null);
      setIsLoading(false);
      return;
    }

    try {
      setIsLoading(true);
      setError(null);
      const response = await cartApi.getCart(brand);
      if (response.data?.cart) {
        setCart(response.data.cart);
        console.log("checlll",response.data.cart);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to load cart');
    } finally {
      setIsLoading(false);
    }
  }, [brand, isAuthenticated]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const addToCart = async (productId: string, quantity: number = 1) => {
    if (!isAuthenticated) {
      throw new Error('Please login to add items to cart');
    }

    try {
      setIsUpdating(true);
      setError(null);
      const response = await cartApi.addToCart({ productId, quantity }, brand);
      if (response.data?.cart) {
        setCart(response.data.cart);
      }
      return { success: true, message: 'Added to cart' };
    } catch (err: any) {
      const errorMsg = err.response?.data?.message || err.message || 'Failed to add to cart';
      setError(errorMsg);
      return { success: false, message: errorMsg };
    } finally {
      setIsUpdating(false);
    }
  };

  const updateQuantity = async (productId: string, quantity: number) => {
    try {
      setIsUpdating(true);
      setError(null);
      const response = await cartApi.updateCartItem(productId, { quantity }, brand);
      if (response.data?.cart) {
        setCart(response.data.cart);
      }
      return { success: true };
    } catch (err: any) {
      const errorMsg = err.response?.data?.message || err.message || 'Failed to update cart';
      setError(errorMsg);
      return { success: false, message: errorMsg };
    } finally {
      setIsUpdating(false);
    }
  };

  const removeFromCart = async (productId: string) => {
    try {
      setIsUpdating(true);
      setError(null);
      const response = await cartApi.removeFromCart(productId, brand);
      if (response.data?.cart) {
        setCart(response.data.cart);
      }
      return { success: true };
    } catch (err: any) {
      const errorMsg = err.response?.data?.message || err.message || 'Failed to remove item';
      setError(errorMsg);
      return { success: false, message: errorMsg };
    } finally {
      setIsUpdating(false);
    }
  };

  const clearCart = async () => {
    try {
      setIsUpdating(true);
      setError(null);
      const response = await cartApi.clearCart(brand);
      if (response.data?.cart) {
        setCart(response.data.cart);
      }
      return { success: true };
    } catch (err: any) {
      const errorMsg = err.response?.data?.message || err.message || 'Failed to clear cart';
      setError(errorMsg);
      return { success: false, message: errorMsg };
    } finally {
      setIsUpdating(false);
    }
  };

  const getItemCount = (): number => {
    return cart?.totalItems || 0;
  };

  const getSubtotal = (): number => {
    return cart?.subtotal || 0;
  };

  return {
    cart,
    items: cart?.items || [],
    itemCount: getItemCount(),
    subtotal: getSubtotal(),
    isLoading,
    isUpdating,
    error,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    refreshCart: fetchCart,
  };
}