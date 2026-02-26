'use client';

import { motion } from 'framer-motion';
import { Search, SlidersHorizontal } from 'lucide-react';
import { useState } from 'react';

interface ProductHeroProps {
  theme: any;
  onSearch?: (query: string) => void;
  onFilterToggle?: () => void;
  totalProducts?: number;
}

export default function ProductHero({ theme, onSearch, onFilterToggle, totalProducts }: ProductHeroProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch) onSearch(searchQuery);
  };

  return (
    <section className="relative pt-10 pb-12 overflow-hidden">
      {/* Background Gradient */}
      <div 
        className="absolute inset-0 -z-10"
        style={{
          background: `linear-gradient(135deg, ${theme.primary}08 0%, ${theme.secondary}08 100%)`,
        }}
      />

      {/* Animated Circles */}
      <div className="absolute top-0 left-0 -z-10">
        <div 
          className="w-64 h-64 rounded-full blur-3xl opacity-20"
          style={{ backgroundColor: theme.primary }}
        />
      </div>
      <div className="absolute bottom-0 right-0 -z-10">
        <div 
          className="w-96 h-96 rounded-full blur-3xl opacity-20"
          style={{ backgroundColor: theme.secondary }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Our <span style={{ color: theme.primary }}>Products</span>
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Discover our premium collection of products
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="relative max-w-xl mx-auto">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full px-6 py-4 pl-14 pr-24 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-500 shadow-lg"
            />
            <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            
            <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center space-x-2">
              <button
                type="button"
                onClick={onFilterToggle}
                className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
              >
                <SlidersHorizontal size={18} className="text-gray-600" />
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors"
              >
                Search
              </button>
            </div>
          </form>

          {/* Total Products */}
          {totalProducts !== undefined && (
            <p className="text-sm text-gray-500 mt-4">
              {totalProducts} products available
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}