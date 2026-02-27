import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export async function serverFetch<T>(
  endpoint: string,
  brand: string,
  options?: RequestInit
): Promise<T> {
  const cookieStore = await cookies();
  const tokenKey = `token_${brand}`;
  const token = cookieStore.get(tokenKey)?.value;

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    'x-brand': brand,
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options?.headers,
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
    cache: 'no-store',
  });

  console.log(`📡 Response status: ${response.status}`);

  if (response.status === 401) {
    console.log('🔄 401 Unauthorized - redirecting to login');
    redirect('/login?callbackUrl=/checkout');
  }

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return response.json();
}