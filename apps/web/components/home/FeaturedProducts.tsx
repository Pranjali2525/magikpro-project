'use client';

import { FeaturedProduct } from '../../types/home';
import { motion } from 'framer-motion';
import Link from 'next/link';
import ProductCard from '../products/ProductCard';
import { ProductPreview } from '../../types/product';
import { ArrowRight, Sparkles } from 'lucide-react';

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
    <section className="py-24 bg-linear-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span 
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium mb-4"
            style={{ 
              backgroundColor: `${theme.primary}15`,
              color: theme.primary 
            }}
          >
            <Sparkles size={16} />
            <span>Curated Selection</span>
          </span>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span style={{ color: theme.primary }}>Products</span>
          </h2>
          
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our most popular and trending products loved by customers
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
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
          className="text-center mt-16"
        >
          <Link
            href="/products"
            className={`group inline-flex items-center space-x-3 px-8 py-4 rounded-full text-white font-semibold transition-all transform hover:scale-105 hover:shadow-xl ${
              isMagikPro ? 'bg-blue-600 hover:bg-blue-700' : 'bg-emerald-600 hover:bg-emerald-700'
            }`}
          >
            <span>View All Products</span>
            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}