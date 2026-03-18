'use client';

import { FeaturedProduct } from '../../types/home';
import { motion } from 'framer-motion';
import Link from 'next/link';
import ProductCard from '../products/ProductCard';
import { ProductPreview } from '../../types/product';

interface FeaturedProductsProps {
  products: FeaturedProduct[];
  theme: any;
  limit?: number; 
}

export default function FeaturedProducts({ 
  products, 
  theme, 
  limit = 4 
}: FeaturedProductsProps) {
  const isMagikPro = theme.name === 'magikpro';

  if (!products.length) {
    return null;
  }

  const limitedProducts = products.slice(0, limit);

  const productPreviews: ProductPreview[] = limitedProducts.map(product => ({
    id: product.id,
    name: product.name,
    slug: product.slug,
    price: product.price,
    originalPrice: product.originalPrice,
    images: product.images,
    hoverImageIndex: product.hoverImageIndex,
    description: product.description,
    stock: product.stock,
    category: product.category
  }));

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Featured <span style={{ color: theme.primary }}>Products</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our most popular and trending products
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {productPreviews.map((product, index) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              index={index} 
              theme={theme} 
            />
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            href="/products"
            className={`inline-flex items-center space-x-2 px-8 py-3 rounded-lg text-white font-semibold transition-all transform hover:scale-105 shadow-lg ${
              isMagikPro ? 'bg-blue-600 hover:bg-blue-700' : 'bg-emerald-600 hover:bg-emerald-700'
            }`}
          >
            <span>View All Products</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}