'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { checkoutApi } from '../api/checkout';
import { useCartContext } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Address } from '../../types/address';

declare global {
  interface Window {
    Razorpay: any;
  }
}

export function useCheckout() {
  const [isLoading, setIsLoading] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [orderSuccess, setOrderSuccess] = useState<any>(null);
  
  const { brand } = useAuth();
  const { refreshCart } = useCartContext();
  const router = useRouter();

  const loadRazorpayScript = (): Promise<boolean> => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const initializeRazorpayPayment = async (
    selectedAddress: Address,
    appliedPromo?: { code: string; discountAmount: number } | null
  ) => {
    try {
      setIsLoading(true);
      setError(null);

      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        setError('Failed to load payment gateway. Please try again.');
        return;
      }

      const response = await checkoutApi.createRazorpayOrder(brand,appliedPromo?.code);
      
      if (response.status !== 'success' || !response.data) {
        setError('Failed to create order');
        return;
      }

      const { razorpayOrder, orderSummary } = response.data;

      const options = {
        key: razorpayOrder.key,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        name: brand === 'magikpro' ? 'MagikPro' : 'NutriNative',
        description: 'Order Payment',
        order_id: razorpayOrder.id,
        handler: async (paymentResponse: any) => {
          try {
            setIsProcessing(true);
            
            const verifyResponse = await checkoutApi.verifyRazorpayPayment({
              razorpay_order_id: paymentResponse.razorpay_order_id,
              razorpay_payment_id: paymentResponse.razorpay_payment_id,
              razorpay_signature: paymentResponse.razorpay_signature,
              appliedPromo: appliedPromo
            }, brand);

            if (verifyResponse.status === 'success' && verifyResponse.data) {
              setOrderSuccess(verifyResponse.data);
              await refreshCart();
            } else {
              setError(verifyResponse.message || 'Payment verification failed');
            }
          } catch (err) {
            setError('Payment verification failed');
          } finally {
            setIsProcessing(false);
          }
        },
        prefill: {
          name: selectedAddress.name,
          email: 'customer@example.com',
          contact: selectedAddress.phone,
        },
        notes: {
          address: selectedAddress.addressLine1,
          promoCode: appliedPromo?.code || ''
        },
        theme: {
          color: brand === 'magikpro' ? '#3B82F6' : '#10B981',
        },
        modal: {
          ondismiss: () => {
            setIsLoading(false);
          },
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();

    } catch (err: any) {
      setError(err.message || 'Failed to initialize payment');
    } finally {
      setIsLoading(false);
    }
  };

  const placeCodOrder = async (
    selectedAddress: Address, 
    notes?: string,
    appliedPromo?: { code: string; discountAmount: number } | null
  ) => {
    try {
      setIsLoading(true);
      setError(null);

      const orderData = {
        addressId: selectedAddress.id,
        paymentMethod: 'cod' as const,
        notes,
        promoCode: appliedPromo?.code 
      };

      const response = await checkoutApi.placeCodOrder(orderData, brand);

      if (response.status === 'success' && response.data) {
        setOrderSuccess(response.data);
        await refreshCart();
      } else {
        setError(response.message || 'Failed to place order');
      }
    } catch (err: any) {
      setError(err.message || 'Failed to place order');
    } finally {
      setIsLoading(false);
    }
  };

  const resetSuccess = () => {
    setOrderSuccess(null);
  };

  return {
    isLoading,
    isProcessing,
    error,
    orderSuccess,
    initializeRazorpayPayment,
    placeCodOrder,
    resetSuccess,
  };
}