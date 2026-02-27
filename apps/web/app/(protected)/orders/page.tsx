import { headers } from 'next/headers';
import { cookies } from 'next/headers'; // Add this import
import { getTheme } from '../../../lib/getTheme';
import { ordersApi } from '../../../lib/api/orders';
import OrdersClient from './OrdersClient';

export default async function OrdersPage() {
  const headerList = await headers();
  const cookieStore = await cookies();
  const brand = headerList.get('x-brand') || 'magikpro';
  const theme = getTheme(brand);

  try {
    // Get token from cookies
    const tokenKey = `token_${brand}`;
    const token = cookieStore.get(tokenKey)?.value;

    console.log('🔍 Fetching orders for brand:', brand);
    console.log('🔍 Token present:', !!token);
    
    // ✅ Use SERVER version with token from cookies
    const response = await ordersApi.getUserOrdersServer(brand, 1, 10, token);
    
    console.log('✅ Orders response:', response);

    return (
      <OrdersClient 
        initialOrders={response.data?.orders || []}
        initialStats={response.data?.stats || {
          pending: 0,
          processing: 0,
          shipped: 0,
          delivered: 0,
          cancelled: 0,
          returned: 0,
          total: 0,
        }}
        initialPagination={response.data?.pagination || {
          page: 1,
          limit: 10,
          total: 0,
          pages: 1,
        }}
        theme={theme}
        brand={brand}
      />
    );
  } catch (error: any) {
    console.error('❌ Orders page error:', error);
    
    return (
      <div className="min-h-screen bg-gray-50 pt-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">My Orders</h1>
            <p className="text-gray-600">
              Failed to load orders. Please try again.
            </p>
          </div>
        </div>
      </div>
    );
  }
}