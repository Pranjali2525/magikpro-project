'use client';

import { Brand } from '../../types/brand';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface StorySectionProps {
  brand: Brand;
}

export default function StorySection({ brand }: StorySectionProps) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Story Content */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Our <span style={{ color: brand.primaryColor || '#3B82F6' }}>Story</span>
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              {brand.about.story}
            </p>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div 
                  className="w-1 h-8 rounded-full mt-1"
                  style={{ backgroundColor: brand.primaryColor || '#3B82F6' }}
                />
                <p className="text-gray-700">
                  <span className="font-semibold">Founded:</span> {brand.about.stats.founded}
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div 
                  className="w-1 h-8 rounded-full mt-1"
                  style={{ backgroundColor: brand.secondaryColor || '#10B981' }}
                />
                <p className="text-gray-700">
                  <span className="font-semibold">Headquarters:</span> {brand.address || 'India'}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Image/Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <div className="aspect-w-16 aspect-h-12 bg-gray-200">
                <div 
                  className="w-full h-full"
                  style={{
                    background: `linear-gradient(135deg, ${brand.primaryColor}40 0%, ${brand.secondaryColor}40 100%)`,
                  }}
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div 
                        className="text-8xl font-bold opacity-20"
                        style={{ color: (brand as any).primaryColor }}
                      >
                        {brand.name.charAt(0)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div 
              className="absolute -top-4 -right-4 w-24 h-24 rounded-full blur-2xl opacity-30"
              style={{ backgroundColor: (brand as any).primaryColor }}
            />
            <div 
              className="absolute -bottom-4 -left-4 w-32 h-32 rounded-full blur-2xl opacity-30"
              style={{ backgroundColor: (brand as any).secondaryColor }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}