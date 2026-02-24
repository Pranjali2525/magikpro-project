'use client';

import { Brand } from '../../types/brand';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Heart, Shield, Star, Users, Zap, Leaf } from 'lucide-react';

interface ValuesSectionProps {
  brand: Brand;
}

const valueIcons: Record<string, any> = {
  'Customer First': Heart,
  'Quality Assurance': Shield,
  'Innovation': Zap,
  'Integrity': Star,
  'Sustainability': Leaf,
  'Teamwork': Users,
};

export default function ValuesSection({ brand }: ValuesSectionProps) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Our <span style={{ color: brand.primaryColor || '#3B82F6' }}>Values</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            The principles that guide everything we do
          </p>
        </div>

        <div 
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {brand.about.values.map((value, index) => {
            const Icon = valueIcons[value] || Star;
            
            return (
              <motion.div
                key={value}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow group"
              >
                <div 
                  className="w-12 h-12 rounded-lg mb-4 flex items-center justify-center group-hover:scale-110 transition-transform"
                  style={{ 
                    background: `linear-gradient(135deg, ${brand.primaryColor}15 0%, ${brand.secondaryColor}15 100%)`,
                  }}
                >
                  <Icon style={{ color: brand.primaryColor || '#3B82F6' }} size={24} />
                </div>
                <h3 className="text-lg font-semibold mb-2">{value}</h3>
                <p className="text-gray-600 text-sm">
                  We believe in putting {value.toLowerCase()} at the heart of everything we do.
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}