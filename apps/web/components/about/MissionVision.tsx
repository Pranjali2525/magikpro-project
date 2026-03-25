// components/about/MissionVision.tsx
'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Target, Eye, Leaf, Heart } from 'lucide-react';

interface MissionVisionProps {
  brand: any;
  theme: any;
  isMagikPro: boolean;
}

export default function MissionVision({ brand, theme, isMagikPro }: MissionVisionProps) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const brandColor = isMagikPro ? '#2563EB' : '#059669';
  
  const mission = isMagikPro
    ? "To create innovative solutions that seamlessly blend ancient wisdom with modern technology, empowering individuals and communities to thrive in an ever-evolving world."
    : "To reconnect families with the nourishing wisdom of traditional Indian nutrition, making pure, natural, and preservative-free foods accessible to every home.";

  const vision = isMagikPro
    ? "To be the most trusted bridge between timeless principles and future-forward innovation, creating lasting impact for generations to come."
    : "To revive India's rich food heritage, ensuring that every household has access to the wholesome nutrition that has sustained our ancestors for millennia.";

  return (
    <section className="py-20 bg-gray-50">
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
            className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-100"
          >
            <div 
              className="w-16 h-16 rounded-xl mb-6 flex items-center justify-center"
              style={{ 
                background: `linear-gradient(135deg, ${brandColor}15 0%, ${brandColor}05 100%)`,
              }}
            >
              <Target size={32} style={{ color: brandColor }} />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-gray-900">Our Mission</h3>
            <p className="text-gray-600 leading-relaxed">
              {mission}
            </p>
          </motion.div>

          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-100"
          >
            <div 
              className="w-16 h-16 rounded-xl mb-6 flex items-center justify-center"
              style={{ 
                background: `linear-gradient(135deg, ${brandColor}15 0%, ${brandColor}05 100%)`,
              }}
            >
              <Eye size={32} style={{ color: brandColor }} />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-gray-900">Our Vision</h3>
            <p className="text-gray-600 leading-relaxed">
              {vision}
            </p>
          </motion.div>
        </div>

        {/* Nature Quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-2 bg-green-50 px-6 py-3 rounded-full">
            <Heart size={16} className="text-green-600 fill-green-600" />
            <p className="text-sm text-gray-600 italic">
              {isMagikPro 
                ? '"Innovation that honors tradition, progress that preserves values."'
                : '"The food of our ancestors is the medicine of our future."'}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}