'use client';

import { motion } from 'framer-motion';
import { Search, SlidersHorizontal } from 'lucide-react';
import { useState } from 'react';

interface ProductHeroProps {
  theme: any;
  onSearch?: (query: string) => void;
  onFilterToggle?: () => void;
}

export default function ProductHero({ theme, onSearch, onFilterToggle }: ProductHeroProps) {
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
          {/* Search Bar */}
          <form onSubmit={handleSearch} className="max-w-xl mx-auto">
            <div className="flex items-center gap-2 rounded-full border border-gray-200 bg-white shadow-lg px-3 sm:px-4 focus-within:outline-none focus-within:ring-2 focus-within:ring-blue-200 focus-within:border-blue-500">
              <Search className="text-gray-400 shrink-0" size={20} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="min-w-0 flex-1 bg-transparent py-3 sm:py-3.5 focus:outline-none text-sm sm:text-base"
              />

              {onFilterToggle && (
                <button
                  type="button"
                  onClick={onFilterToggle}
                  className="shrink-0 p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
                  aria-label="Filter"
                >
                  <SlidersHorizontal size={18} className="text-gray-600" />
                </button>
              )}

              <button
                type="submit"
                className="shrink-0 px-4 sm:px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors text-sm sm:text-base whitespace-nowrap"
              >
                Search
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}