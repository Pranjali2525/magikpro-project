'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { getTheme } from '../../../lib/getTheme';
import { ordersApi } from '../../../lib/api/orders';
import { TrackOrderResponse } from '../../../types/orders';
import TrackOrderForm from '../../../components/track/TrackOrderForm';
import TrackOrderResult from '../../../components/track/TrackOrderResult';
import TrackOrderSkeleton from '../../../components/track/TrackOrderSkeleton';
import TrackOrderNotFound from '../../../components/track/TrackOrderNotFound';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

// Use your existing types
interface TrackOrderData {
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
}

function TrackOrderContent() {
  const searchParams = useSearchParams();
  const orderParam = searchParams.get('order');
  
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<TrackOrderData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [searchedOrder, setSearchedOrder] = useState<string>('');
  
  // Get brand from headers or localStorage (you might have this in context)
  // For now, we'll detect from domain or use default
  const [brand, setBrand] = useState('magikpro');
  const [theme, setTheme] = useState<any>(null);

  // Detect brand from hostname (since this is client component)
  useEffect(() => {
    const hostname = window.location.hostname;
    const detectedBrand = hostname.includes('nutrinative') ? 'nutrinative' : 'magikpro';
    setBrand(detectedBrand);
    setTheme(getTheme(detectedBrand));
  }, []);

  // Auto-track if order number in URL
  useEffect(() => {
    if (orderParam) {
      handleTrack(orderParam);
    }
  }, [orderParam]);

  const handleTrack = async (orderNumber: string) => {
    setIsLoading(true);
    setError(null);
    setSearchedOrder(orderNumber);
    
    try {
      const response = await ordersApi.trackOrder(orderNumber, brand);
      
      if (response.status === 'success' && response.data) {
        setResult(response.data);
      } else {
        setError(response.message || 'Order not found');
        setResult(null);
      }
    } catch (err) {
      setError('Failed to track order. Please try again.');
      setResult(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBack = () => {
    setResult(null);
    setError(null);
    setSearchedOrder('');
  };

  if (!theme) {
    return <TrackOrderSkeleton />;
  }

  return (
    <div className="min-h-screen bg-linear-to-b from-gray-50 to-white pt-10 pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button (only when showing result) */}
        {(result || error) && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-6"
          >
            <button
              onClick={handleBack}
              className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors group"
            >
              <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
              <span>Back to Track Another Order</span>
            </button>
          </motion.div>
        )}

        {/* Content */}
        {isLoading ? (
          <TrackOrderSkeleton />
        ) : error ? (
          <TrackOrderNotFound 
            orderNumber={searchedOrder} 
            onBack={handleBack} 
            theme={theme} 
          />
        ) : result ? (
          <TrackOrderResult 
            data={result} 
            theme={theme} 
            onBack={handleBack} 
          />
        ) : (
          <TrackOrderForm 
            onTrack={handleTrack} 
            isLoading={isLoading} 
            theme={theme} 
          />
        )}
      </div>
    </div>
  );
}

export default function TrackOrderPage() {
  return (
    <Suspense fallback={<TrackOrderSkeleton />}>
      <TrackOrderContent />
    </Suspense>
  );
}