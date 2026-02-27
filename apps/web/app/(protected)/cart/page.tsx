import { headers } from 'next/headers';
import { getTheme } from '../../../lib/getTheme';
import { cartApi } from '../../../lib/api/cart';
import CartClient from './CartClient';
import { redirect } from 'next/navigation';

export default async function CartPage() {
  const headerList = await headers();
  const brand = headerList.get('x-brand') || 'magikpro';
  const theme = getTheme(brand);

  try {
    // Check if user is authenticated by trying to fetch cart
    const response = await cartApi.getCart(brand);
    
    return <div className="min-h-screen bg-gray-50">
      <CartClient initialCart={response.data?.cart || null} theme={theme} brand={brand} />
    </div>;
  } catch (error: any) {
    // If unauthorized, redirect to login
    if (error.response?.status === 401) {
      redirect('/login');
    }
    
    return <div className="min-h-screen bg-gray-50">
      <CartClient initialCart={null} theme={theme} brand={brand} />
    </div>;
  }
}