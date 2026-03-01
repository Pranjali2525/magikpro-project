'use client';

import { Category } from '../../types/home';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Package, ArrowRight } from 'lucide-react';

interface CategoryShowcaseProps {
  categories: Category[];
  theme: any;
}

export default function CategoryShowcase({ categories, theme }: CategoryShowcaseProps) {
  if (!categories.length) {
    return null;
  }

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Shop by <span style={{ color: theme.primary }}>Category</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Browse our wide range of products by category
          </p>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link
                href={`/products?category=${category.slug}`}
                className="block group"
              >
                <div className="bg-gray-50 rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 group-hover:scale-105">
                  <div
                    className="w-16 h-16 mx-auto mb-3 rounded-lg flex items-center justify-center"
                    style={{
                      background: `linear-gradient(135deg, ${theme.primary}20 0%, ${theme.secondary}20 100%)`,
                    }}
                  >
                    <Package size={28} style={{ color: theme.primary }} />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1">{category.name}</h3>
                  <p className="text-xs text-gray-500">{category.productCount} Products</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* View All Categories */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-8"
        >
          <Link
            href="/products"
            className="inline-flex items-center space-x-2 text-sm font-medium hover:underline"
            style={{ color: theme.primary }}
          >
            <span>Browse All Categories</span>
            <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}