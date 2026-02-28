'use client';

import { useState, useEffect, useCallback } from 'react';
import { Wishlist, WishlistItem } from '../../types/wishlist';
import { wishlistApi } from '../api/wishlist';
import { useAuth } from '../context/AuthContext';

export function useWishlist() {
  const [wishlist, setWishlist] = useState<Wishlist | null>(null);
  const [items, setItems] = useState<WishlistItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { brand, isAuthenticated } = useAuth();

  const fetchWishlist = useCallback(async () => {
    if (!isAuthenticated) {
      setWishlist(null);
      setItems([]);
      setIsLoading(false);
      return;
    }

    try {
      setIsLoading(true);
      setError(null);
      const response = await wishlistApi.getWishlist(brand);
      
      if (response.status === 'success' && response.data?.wishlist) {
        setWishlist(response.data.wishlist);
        setItems(response.data.wishlist.items);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to load wishlist');
    } finally {
      setIsLoading(false);
    }
  }, [brand, isAuthenticated]);

  useEffect(() => {
    fetchWishlist();
  }, [fetchWishlist]);

  // Check if product is in wishlist
  const isInWishlist = useCallback((productId: string): boolean => {
    return items.some(item => item.productId === productId);
  }, [items]);

  // Add to wishlist with optimistic update
  const addToWishlist = async (productId: string, productSnapshot?: any) => {
    if (!isAuthenticated) {
      throw new Error('Please login to add to wishlist');
    }

    // Optimistic update
    if (productSnapshot && wishlist) {
      const newItem: WishlistItem = {
        productId,
        addedAt: new Date().toISOString(),
        productSnapshot: {
          name: productSnapshot.name,
          slug: productSnapshot.slug,
          price: productSnapshot.price,
          image: productSnapshot.image || '',
          inStock: productSnapshot.inStock || true,
        },
      };

      const optimisticWishlist = {
        ...wishlist,
        items: [newItem, ...items],
        totalItems: items.length + 1,
      };
      
      setWishlist(optimisticWishlist);
      setItems([newItem, ...items]);
    }

    try {
      setIsUpdating(true);
      setError(null);
      const response = await wishlistApi.addToWishlist(productId, brand);
      
      if (response.status === 'success' && response.data?.wishlist) {
        setWishlist(response.data.wishlist);
        setItems(response.data.wishlist.items);
      }
      return { success: true, message: 'Added to wishlist' };
    } catch (err: any) {
      // Revert optimistic update on error
      fetchWishlist();
      const errorMsg = err.response?.data?.message || err.message || 'Failed to add to wishlist';
      setError(errorMsg);
      return { success: false, message: errorMsg };
    } finally {
      setIsUpdating(false);
    }
  };

  // Remove from wishlist with optimistic update
  const removeFromWishlist = async (productId: string) => {
    // Optimistic update
    if (wishlist) {
      const optimisticItems = items.filter(item => item.productId !== productId);
      const optimisticWishlist = {
        ...wishlist,
        items: optimisticItems,
        totalItems: optimisticItems.length,
      };
      
      setWishlist(optimisticWishlist);
      setItems(optimisticItems);
    }

    try {
      setIsUpdating(true);
      setError(null);
      const response = await wishlistApi.removeFromWishlist(productId, brand);
      
      if (response.status === 'success' && response.data?.wishlist) {
        setWishlist(response.data.wishlist);
        setItems(response.data.wishlist.items);
      }
      return { success: true, message: 'Removed from wishlist' };
    } catch (err: any) {
      // Revert on error
      fetchWishlist();
      const errorMsg = err.response?.data?.message || err.message || 'Failed to remove from wishlist';
      setError(errorMsg);
      return { success: false, message: errorMsg };
    } finally {
      setIsUpdating(false);
    }
  };

  // Move to cart
  const moveToCart = async (productId: string) => {
    // Optimistic update - remove from wishlist
    if (wishlist) {
      const optimisticItems = items.filter(item => item.productId !== productId);
      const optimisticWishlist = {
        ...wishlist,
        items: optimisticItems,
        totalItems: optimisticItems.length,
      };
      
      setWishlist(optimisticWishlist);
      setItems(optimisticItems);
    }

    try {
      setIsUpdating(true);
      setError(null);
      const response = await wishlistApi.moveToCart(productId, brand);
      
      if (response.status === 'success' && response.data?.wishlist) {
        setWishlist(response.data.wishlist);
        setItems(response.data.wishlist.items);
      }
      return { success: true, message: 'Moved to cart' };
    } catch (err: any) {
      fetchWishlist();
      const errorMsg = err.response?.data?.message || err.message || 'Failed to move to cart';
      setError(errorMsg);
      return { success: false, message: errorMsg };
    } finally {
      setIsUpdating(false);
    }
  };

  // Clear wishlist
  const clearWishlist = async () => {
    // Optimistic update
    if (wishlist) {
      const optimisticWishlist = {
        ...wishlist,
        items: [],
        totalItems: 0,
      };
      setWishlist(optimisticWishlist);
      setItems([]);
    }

    try {
      setIsUpdating(true);
      setError(null);
      const response = await wishlistApi.clearWishlist(brand);
      
      if (response.status === 'success' && response.data?.wishlist) {
        setWishlist(response.data.wishlist);
        setItems(response.data.wishlist.items);
      }
      return { success: true, message: 'Wishlist cleared' };
    } catch (err: any) {
      fetchWishlist();
      const errorMsg = err.response?.data?.message || err.message || 'Failed to clear wishlist';
      setError(errorMsg);
      return { success: false, message: errorMsg };
    } finally {
      setIsUpdating(false);
    }
  };

  return {
    wishlist,
    items,
    itemCount: items.length,
    isLoading,
    isUpdating,
    error,
    isInWishlist,
    addToWishlist,
    removeFromWishlist,
    moveToCart,
    clearWishlist,
    refreshWishlist: fetchWishlist,
  };
}