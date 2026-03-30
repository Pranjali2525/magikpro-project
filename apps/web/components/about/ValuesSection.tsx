// components/about/ValuesSection.tsx
'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Heart, Shield, Star, Users, Zap, Leaf, Award, Sparkles, Flower2, Sun, Droplet, Feather } from 'lucide-react';

interface ValuesSectionProps {
  brand: any;
  theme: any;
  isMagikPro: boolean;
}

const valueIcons: Record<string, any> = {
  'Customer First': Heart,
  'Quality Assurance': Shield,
  'Innovation': Zap,
  'Integrity': Star,
  'Sustainability': Leaf,
  'Teamwork': Users,
  'Excellence': Award,
  'Passion': Sparkles,
  'Purity': Droplet,
  'Wellness': Flower2,
  'Nature': Leaf,
  'Care': Heart,
};

export default function ValuesSection({ brand, theme, isMagikPro }: ValuesSectionProps) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const brandColor = isMagikPro ? '#2563EB' : '#059669';
  const values = brand?.about?.values || [
    "Customer First",
    "Quality Assurance",
    "Innovation",
    "Integrity",
    "Sustainability"
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-40 right-20 w-96 h-96 rounded-full bg-green-300 blur-3xl" />
        <div className="absolute bottom-40 left-20 w-80 h-80 rounded-full bg-blue-300 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-green-100 px-4 py-2 rounded-full mb-4">
            <Leaf size={16} className="text-green-600" />
            <span className="text-sm font-medium text-green-700">What We Stand For</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our <span style={{ color: brandColor }}>Values</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-green-400 to-green-600 rounded-full mx-auto" />
          <p className="text-gray-600 max-w-2xl mx-auto mt-4">
            The principles that guide everything we do
          </p>
        </motion.div>

        {/* Values Grid */}
        <div 
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {values.map((value: string, index: number) => {
            const Icon = valueIcons[value] || Star;
            
            return (
              <motion.div
                key={value}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-white rounded-2xl p-8 shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-transparent"
              >
                {/* Icon Container */}
                <div 
                  className="w-16 h-16 rounded-2xl mb-5 flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                  style={{ 
                    background: `linear-gradient(135deg, ${brandColor}15 0%, ${brandColor}08 100%)`,
                  }}
                >
                  <Icon size={32} style={{ color: brandColor }} strokeWidth={1.5} />
                </div>
                
                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {value}
                </h3>
                
                {/* Description */}
                <p className="text-gray-500 text-sm leading-relaxed">
                  We believe in putting {value.toLowerCase()} at the heart of everything we do.
                </p>

                {/* Decorative Line */}
                <div 
                  className="mt-4 w-12 h-0.5 rounded-full transition-all duration-300 group-hover:w-16"
                  style={{ backgroundColor: brandColor }}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 bg-gradient-to-r from-green-50 to-emerald-50 px-6 py-3 rounded-full shadow-sm border border-green-100">
            <Heart size={18} className="text-green-600 fill-green-600" />
            <p className="text-sm text-gray-700 font-medium">
              {isMagikPro 
                ? "Values driven by innovation, grounded in trust."
                : "Values rooted in nature, guided by tradition."}
            </p>
            <Sparkles size={16} className="text-green-600" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}