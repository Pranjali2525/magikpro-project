'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { Cart } from '../../types/cart';
import { cartApi } from '../../lib/api/cart';
import { useAuth } from '../../lib/context/AuthContext';

export function useCart() {
  const [cart, setCart] = useState<Cart | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { brand, isAuthenticated } = useAuth();
  
  // Use ref to prevent multiple fetches
  const fetchedRef = useRef(false);

  const fetchCart = useCallback(async () => {
    if (!isAuthenticated) {
      setCart(null);
      setIsLoading(false);
      return;
    }

    // Prevent multiple fetches
    if (fetchedRef.current) return;
    
    try {
      setIsLoading(true);
      setError(null);
      const response = await cartApi.getCart(brand);
      if (response.data?.cart) {
        setCart(response.data.cart);
        fetchedRef.current = true; 
      }
    } catch (err: any) {
      setError(err.message || 'Failed to load cart');
    } finally {
      setIsLoading(false);
    }
  }, [brand, isAuthenticated]);

  useEffect(() => {
    fetchedRef.current = false; 
    fetchCart();
  }, [fetchCart]);

  const addToCart = async (productId: string, quantity: number = 1, product?: any) => {
    if (!isAuthenticated) {
      throw new Error('Please login to add items to cart');
    }

    if (cart && product) {
      const existingItem = cart.items.find(item => item.productId === productId);
      
      const optimisticCart = { ...cart };
      
      if (existingItem) {
        optimisticCart.items = cart.items.map(item =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        optimisticCart.items = [
          ...cart.items,
          {
            productId,
            quantity,
            price: product.price,
            name: product.name,
            image: product.images?.[0] || '',
            slug: product.slug
          }
        ];
      }
      
      optimisticCart.totalItems = optimisticCart.items.reduce((sum, item) => sum + item.quantity, 0);
      optimisticCart.subtotal = optimisticCart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      
      setCart(optimisticCart);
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
      fetchCart(); // Revert on error
      const errorMsg = err.response?.data?.message || err.message || 'Failed to add to cart';
      setError(errorMsg);
      return { success: false, message: errorMsg };
    } finally {
      setIsUpdating(false);
    }
  };

  // Update quantity with optimistic update
  const updateQuantity = async (productId: string, quantity: number) => {
    if (!cart) return { success: false };

    const optimisticCart = { ...cart };
    optimisticCart.items = cart.items.map(item =>
      item.productId === productId ? { ...item, quantity } : item
    );
    optimisticCart.totalItems = optimisticCart.items.reduce((sum, item) => sum + item.quantity, 0);
    optimisticCart.subtotal = optimisticCart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    setCart(optimisticCart);

    try {
      setIsUpdating(true);
      setError(null);
      const response = await cartApi.updateCartItem(productId, { quantity }, brand);
      if (response.data?.cart) {
        setCart(response.data.cart);
      }
      return { success: true };
    } catch (err: any) {
      fetchCart(); 
      const errorMsg = err.response?.data?.message || err.message || 'Failed to update cart';
      setError(errorMsg);
      return { success: false, message: errorMsg };
    } finally {
      setIsUpdating(false);
    }
  };

  const removeFromCart = async (productId: string) => {
    if (!cart) return { success: false };

    const optimisticCart = { ...cart };
    optimisticCart.items = cart.items.filter(item => item.productId !== productId);
    optimisticCart.totalItems = optimisticCart.items.reduce((sum, item) => sum + item.quantity, 0);
    optimisticCart.subtotal = optimisticCart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    setCart(optimisticCart);

    try {
      setIsUpdating(true);
      setError(null);
      const response = await cartApi.removeFromCart(productId, brand);
      if (response.data?.cart) {
        setCart(response.data.cart);
      }
      return { success: true };
    } catch (err: any) {
      fetchCart(); 
      const errorMsg = err.response?.data?.message || err.message || 'Failed to remove item';
      setError(errorMsg);
      return { success: false, message: errorMsg };
    } finally {
      setIsUpdating(false);
    }
  };

  return {
    cart,
    items: cart?.items || [],
    itemCount: cart?.totalItems || 0,
    subtotal: cart?.subtotal || 0,
    isLoading,
    isUpdating,
    error,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart: async () => { /* your clear cart function */ },
    refreshCart: fetchCart,
  };
}