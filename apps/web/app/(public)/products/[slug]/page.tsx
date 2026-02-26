import { headers } from 'next/headers';
import { getTheme } from '../../../../lib/getTheme';
import { productApi } from '../../../../lib/api/product';
import { notFound } from 'next/navigation';
import ProductDetailsClient from './ProductDetailsClient';

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const headerList = await headers();
  const brand = headerList.get('x-brand') || 'magikpro';
  const theme = getTheme(brand);
  
  const { slug } = await params;

  try {
    const response = await productApi.getProductBySlug(slug, brand);
    
    if (!response.data) {
      notFound();
    }

    const { product, relatedProducts } = response.data;

    return (
      <ProductDetailsClient 
        product={product} 
        relatedProducts={relatedProducts || []} 
        theme={theme} 
        brand={brand} 
      />
    );
  } catch (error) {
    console.error('Error fetching product:', error);
    notFound();
  }
}