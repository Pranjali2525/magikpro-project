import { headers } from 'next/headers';
import { cookies } from 'next/headers';
import { getTheme } from '../../../../lib/getTheme';
import { ordersApi } from '../../../../lib/api/orders';
import { notFound, redirect } from 'next/navigation';
import OrderDetailsClient from './OrderDetailsClient';

interface OrderDetailsPageProps {
  params: Promise<{
    orderId: string;
  }>;
}

export default async function OrderDetailsPage({ params }: OrderDetailsPageProps) {
  const { orderId } = await params;
  const headerList = await headers();
  const cookieStore = await cookies();
  const brand = headerList.get('x-brand') || 'magikpro';
  const theme = getTheme(brand);

  if (!orderId) {
    console.log('❌ No orderId provided');
    redirect('/orders');
  }

  try {
    const tokenKey = `token_${brand}`;
    const token = cookieStore.get(tokenKey)?.value;

    const response = await ordersApi.getOrderByIdServer(orderId, brand, token);
    
    if (!response.data?.order) {
      console.log('❌ Order not found');
      notFound();
    }

    return (
      <OrderDetailsClient 
        order={response.data.order}
        theme={theme}
        brand={brand}
      />
    );
  } catch (error: any) {
    console.error('❌ Order details error:', {
      message: error.message,
      status: error.response?.status,
    });
    
    if (error.message?.includes('401') || error.response?.status === 401) {
      redirect('/login?callbackUrl=/orders');
    }
    
    // If order not found, show 404
    if (error.message?.includes('404') || error.response?.status === 404) {
      notFound();
    }
    
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Order Details</h1>
            <p className="text-gray-600">
              Failed to load order details. Please try again.
            </p>
          </div>
        </div>
      </div>
    );
  }
}