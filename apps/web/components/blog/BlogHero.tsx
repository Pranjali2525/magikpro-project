'use client';

import { motion } from 'framer-motion';
import { Search } from 'lucide-react';

interface BlogHeroProps {
  theme: any;
  onSearch?: (query: string) => void;
}

export default function BlogHero({ theme, onSearch }: BlogHeroProps) {
  return (
    <section className="relative pt-10 pb-16 overflow-hidden">
      {/* Background Gradient */}
      <div 
        className="absolute inset-0 -z-10"
        style={{
          background: `linear-gradient(135deg, ${theme.primary}10 0%, ${theme.secondary}10 100%)`,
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
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Our <span style={{ color: theme.primary }}>Blog</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Insights, stories, and updates from our team
          </p>

          {/* Search Bar (Optional) */}
          {onSearch && (
            <div className="relative max-w-xl mx-auto">
              <input
                type="text"
                placeholder="Search articles..."
                className="w-full px-6 py-4 pl-14 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-500 shadow-lg"
                onChange={(e) => onSearch(e.target.value)}
              />
              <Search 
                className="absolute left-5 top-1/2 transform -translate-y-1/2 text-gray-400" 
                size={20} 
              />
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}