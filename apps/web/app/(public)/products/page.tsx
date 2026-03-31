import { headers } from 'next/headers';
import { getTheme } from '../../../lib/getTheme';
import { productApi } from '../../../lib/api/product';
import ProductsClient from './ProductsClient';

export default async function ProductsPage() {
  const headerList = await headers();
  const brand = headerList.get('x-brand') || 'magikpro';
  const theme = getTheme(brand);

  try {
    const initialData = await productApi.getProducts(brand, {}, 1, 12);
    
    return (
      <ProductsClient 
        key={brand}
        initialProducts={initialData.data?.products || []} 
        initialPagination={initialData.data?.pagination || { page: 1, limit: 12, total: 0, pages: 1 }}
        initialCategories={initialData.data?.filters?.categories || []}
        theme={theme}
        brand={brand}
      />
    );
  } catch (error) {
    console.error('Failed to load products:', error);
    return (
      <div className="min-h-screen bg-white pt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Products</h1>
            <p className="text-gray-600">
              Failed to load products. Please try again later.
            </p>
          </div>
        </div>
      </div>
    );
  }
}