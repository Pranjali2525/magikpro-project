'use client';

import { Brand } from '../../types/brand';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Target, Eye } from 'lucide-react';

interface MissionVisionProps {
  brand: Brand;
}

export default function MissionVision({ brand }: MissionVisionProps) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div 
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
          >
            <div 
              className="w-16 h-16 rounded-xl mb-6 flex items-center justify-center"
              style={{ 
                background: `linear-gradient(135deg, ${brand.primaryColor}20 0%, ${brand.secondaryColor}20 100%)`,
              }}
            >
              <Target size={32} style={{ color: brand.primaryColor || '#3B82F6' }} />
            </div>
            <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
            <p className="text-gray-600 leading-relaxed">
              {brand.about.mission}
            </p>
          </motion.div>

          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
          >
            <div 
              className="w-16 h-16 rounded-xl mb-6 flex items-center justify-center"
              style={{ 
                background: `linear-gradient(135deg, ${brand.primaryColor}20 0%, ${brand.secondaryColor}20 100%)`,
              }}
            >
              <Eye size={32} style={{ color: brand.secondaryColor || '#10B981' }} />
            </div>
            <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
            <p className="text-gray-600 leading-relaxed">
              {brand.about.vision}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}