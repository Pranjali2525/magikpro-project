'use client';

import { Category } from '../../types/home';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Package, ArrowRight, Sparkles, TrendingUp, Star, Shield } from 'lucide-react';

interface CategoryShowcaseProps {
  categories: Category[];
  theme: any;
}

const categoryIcons = [
  Package,
  Sparkles,
  TrendingUp,
  Star,
  Shield,
  Package,
];

export default function CategoryShowcase({ categories, theme }: CategoryShowcaseProps) {
  if (!categories.length) {
    return null;
  }

  return (
    <section className="py-20 bg-linear-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span 
            className="inline-block px-4 py-2 rounded-full text-sm font-medium mb-4"
            style={{ 
              backgroundColor: `${theme.primary}15`,
              color: theme.primary 
            }}
          >
            Browse Categories
          </span>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Shop by <span style={{ color: theme.primary }}>Category</span>
          </h2>
          
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Find exactly what you need with our wide range of categories
          </p>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((category, index) => {
            const Icon = categoryIcons[index % categoryIcons.length];
            
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <Link
                  href={`/products?category=${category.slug}`}
                  className="block group"
                >
                  <div className="bg-white rounded-2xl p-8 text-center hover:shadow-2xl transition-all duration-300 border border-gray-100">
                    <div
                      className="w-20 h-20 mx-auto mb-4 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                      style={{
                        background: `linear-gradient(135deg, ${theme.primary}15 0%, ${theme.secondary}15 100%)`,
                      }}
                    >
                      <Package size={32} style={{ color: theme.primary }} />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2 text-lg">{category.name}</h3>
                    <p className="text-sm text-gray-500">{category.productCount} Products</p>
                    
                    {/* Hover Indicator */}
                    <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <ArrowRight 
                        size={20} 
                        className="mx-auto"
                        style={{ color: theme.primary }}
                      />
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* View All Categories */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            href="/products"
            className="inline-flex items-center space-x-2 text-sm font-medium hover:underline group"
            style={{ color: theme.primary }}
          >
            <span>Browse All Categories</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}