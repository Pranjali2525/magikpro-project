// components/about/MissionVision.tsx
'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Target, Eye, Leaf, Heart, Sparkles, Award } from 'lucide-react';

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
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-green-100 px-4 py-2 rounded-full mb-4">
            <Leaf size={16} className="text-green-600" />
            <span className="text-sm font-medium text-green-700">Our Guiding Light</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our <span style={{ color: brandColor }}>Purpose</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-green-400 to-green-600 rounded-full mx-auto" />
        </motion.div>

        <div 
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 gap-10"
        >
          {/* Mission Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="group bg-white rounded-3xl p-10 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-transparent"
          >
            <div 
              className="w-20 h-20 rounded-2xl mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
              style={{ 
                background: `linear-gradient(135deg, ${brandColor}20 0%, ${brandColor}10 100%)`,
              }}
            >
              <Target size={42} style={{ color: brandColor }} strokeWidth={1.5} />
            </div>
            <h3 className="text-2xl md:text-3xl font-bold mb-4 text-gray-900">Our Mission</h3>
            <p className="text-gray-600 leading-relaxed text-base">
              {mission}
            </p>
            <div className="mt-6 pt-4 border-t border-gray-100">
              <div className="flex items-center gap-2 text-sm text-green-600">
                <Sparkles size={14} />
                <span>Committed to {isMagikPro ? 'Excellence' : 'Purity'}</span>
              </div>
            </div>
          </motion.div>

          {/* Vision Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="group bg-white rounded-3xl p-10 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-transparent"
          >
            <div 
              className="w-20 h-20 rounded-2xl mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
              style={{ 
                background: `linear-gradient(135deg, ${brandColor}20 0%, ${brandColor}10 100%)`,
              }}
            >
              <Eye size={42} style={{ color: brandColor }} strokeWidth={1.5} />
            </div>
            <h3 className="text-2xl md:text-3xl font-bold mb-4 text-gray-900">Our Vision</h3>
            <p className="text-gray-600 leading-relaxed text-base">
              {vision}
            </p>
            <div className="mt-6 pt-4 border-t border-gray-100">
              <div className="flex items-center gap-2 text-sm text-green-600">
                <Award size={14} />
                <span>Inspiring {isMagikPro ? 'Innovation' : 'Wellness'} for generations</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Nature Quote - Enhanced */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 bg-gradient-to-r from-green-50 to-emerald-50 px-8 py-4 rounded-full shadow-sm border border-green-100">
            <Heart size={20} className="text-green-600 fill-green-600" />
            <p className="text-base text-gray-700 font-medium italic">
              {isMagikPro 
                ? '"Innovation that honors tradition, progress that preserves values."'
                : '"The food of our ancestors is the medicine of our future."'}
            </p>
            <Leaf size={18} className="text-green-600" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}