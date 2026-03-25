// components/about/PhilosophySection.tsx
'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Leaf, Sparkles, Heart, Clock, Flower2, Sun } from 'lucide-react';

interface PhilosophySectionProps {
  brand: any;
  theme: any;
  isMagikPro: boolean;
}

export default function PhilosophySection({ brand, theme, isMagikPro }: PhilosophySectionProps) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const brandColor = isMagikPro ? '#2563EB' : '#059669';
  const brandName = brand?.name || (isMagikPro ? 'MagikPro' : 'NutriNative');

  // Brand-specific philosophy text
  const philosophyText = isMagikPro
    ? "At MagikPro, we believe the future of innovation lies in our ability to transform challenges into opportunities. Our journey began with a simple, powerful realization: modern technology demands ancient wisdom. In an age dominated by complex systems and synthetic solutions, we set out to reconnect people with authentic, handcrafted, and naturally powerful digital experiences."
    : "At NutriNative, we believe the future of health lies in our past — in the ancient, time-tested nutrition that has nurtured generations before us. Our journey began with a simple, powerful realization: modern lifestyles demand ancient wisdom. In an age dominated by processed foods and synthetic supplements, we set out to reconnect families with real, native nourishment — pure, handcrafted, and naturally powerful.";

  const parentCompany = isMagikPro
    ? "MagikPro, under the parent company ShuddhaSattva Innovations Pvt Ltd"
    : "NutriNative, under the parent company ShuddhaSattva NutriNative Private Limited";

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Philosophy Content */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Leaf size={24} className="text-green-600" />
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Our <span style={{ color: brandColor }}>Philosophy</span>
              </h2>
            </div>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              {philosophyText}
            </p>
            <p className="text-md text-gray-700 leading-relaxed font-medium">
              {parentCompany} is our heartfelt answer — a bridge between {isMagikPro ? 'innovation and tradition' : "India's rich traditional food heritage and the convenience required for today’s fast-paced lives"}.
            </p>
            
            <div className="flex flex-wrap gap-3 mt-6">
              <div className="flex items-center gap-2 bg-green-50 px-3 py-1.5 rounded-full">
                <Clock size={14} className="text-green-600" />
                <span className="text-xs font-medium text-green-700">Time-Tested Wisdom</span>
              </div>
              <div className="flex items-center gap-2 bg-green-50 px-3 py-1.5 rounded-full">
                <Heart size={14} className="text-green-600" />
                <span className="text-xs font-medium text-green-700">Pure & Handcrafted</span>
              </div>
              <div className="flex items-center gap-2 bg-green-50 px-3 py-1.5 rounded-full">
                <Sparkles size={14} className="text-green-600" />
                <span className="text-xs font-medium text-green-700">Naturally Powerful</span>
              </div>
            </div>
          </motion.div>

          {/* Philosophy Image/Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <div 
                className="aspect-square w-full"
                style={{
                  background: `linear-gradient(135deg, ${brandColor}10 0%, ${brandColor}05 100%)`,
                }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="relative">
                      <Sun size={100} className="opacity-20 mx-auto" style={{ color: brandColor }} />
                      <Flower2 size={60} className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-30" style={{ color: brandColor }} />
                    </div>
                    <p className="mt-6 text-sm text-gray-500 font-medium">{isMagikPro ? 'Innovation meets Tradition' : 'Ancient Wisdom, Modern Living'}</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div 
              className="absolute -top-4 -right-4 w-24 h-24 rounded-full blur-2xl opacity-30"
              style={{ backgroundColor: brandColor }}
            />
            <div 
              className="absolute -bottom-4 -left-4 w-32 h-32 rounded-full blur-2xl opacity-30"
              style={{ backgroundColor: brandColor }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}