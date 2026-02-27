import { headers } from 'next/headers';
import { getTheme } from '../../../lib/getTheme';
import { redirect } from 'next/navigation';
import { serverFetch } from '../../../lib/api/server-fetch';
import CheckoutClient from './CheckoutClient';
import { ShoppingBag } from 'lucide-react';
import Link from 'next/link';

export default async function CheckoutPage() {
  const headerList = await headers();
  const brand = headerList.get('x-brand') || 'magikpro';
  const theme = getTheme(brand);

  try {
    // Fetch cart data using server fetch
    const cartResponse = await serverFetch<any>('/cart', brand);
    
     if (!cartResponse?.data?.cart || cartResponse.data.cart.items.length === 0) {
      return (
        <div className="min-h-screen bg-gray-50 pt-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center">
              <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShoppingBag size={32} className="text-gray-400" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900 mb-4">Your Cart is Empty</h1>
              <p className="text-gray-600 mb-8">
                Please add some products to your cart before proceeding to checkout.
              </p>
              <Link href="/products"
                className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      );
    }
    
    // Fetch addresses using server fetch
    const addressesResponse = await serverFetch<any>('/user/addresses', brand);

    return (
      <CheckoutClient
        initialCart={cartResponse.data.cart}
        initialAddresses={addressesResponse.data?.addresses || []}
        theme={theme}
        brand={brand}
      />
    );
  } catch (error) {
    console.error('Checkout page error:', error);
    
    return (
      <div className="min-h-screen bg-white pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Checkout</h1>
            <p className="text-gray-600">
              Failed to load checkout. Please try again.
            </p>
          </div>
        </div>
      </div>
    );
  }
}