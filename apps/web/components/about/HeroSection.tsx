'use client';

import { Brand } from '../../types/brand';
import { motion } from 'framer-motion';

interface HeroSectionProps {
  brand: Brand;
}

export default function HeroSection({ brand }: HeroSectionProps) {
  return (
    <section className="relative pt-10 pb-16 overflow-hidden">
      {/* Background with brand color gradient */}
      <div 
        className="absolute inset-0 -z-10"
        style={{
          background: `linear-gradient(135deg, ${brand.primaryColor}15 0%, ${brand.secondaryColor}15 100%)`,
        }}
      />
      
      {/* Animated circles */}
      <div className="absolute top-0 left-0 -z-10">
        <div 
          className="w-64 h-64 rounded-full blur-3xl opacity-20"
          style={{ backgroundColor: brand.primaryColor || '#3B82F6' }}
        />
      </div>
      <div className="absolute bottom-0 right-0 -z-10">
        <div 
          className="w-96 h-96 rounded-full blur-3xl opacity-20"
          style={{ backgroundColor: brand.secondaryColor || '#10B981' }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          {/* Brand Logo */}
          {brand.logo && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="mb-8"
            >
              <img 
                src={brand.logo} 
                alt={brand.name}
                className="h-25 rounded-full mx-auto"
              />
            </motion.div>
          )}

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
            style={{ color: brand.primaryColor || '#1F2937' }}
          >
            {brand.about.title}
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
          >
            {brand.about.description}
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}