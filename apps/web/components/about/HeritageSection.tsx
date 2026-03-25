// components/about/HeritageSection.tsx
'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Wheat, Flower, Apple, Leaf, Sparkles, Heart } from 'lucide-react';

interface HeritageSectionProps {
  brand: any;
  theme: any;
  isMagikPro: boolean;
}

export default function HeritageSection({ brand, theme, isMagikPro }: HeritageSectionProps) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const brandColor = isMagikPro ? '#2563EB' : '#059669';

  // Heritage elements based on brand
  const heritageItems = isMagikPro
    ? [
        { icon: Sparkles, title: "Innovation", description: "Cutting-edge technology inspired by nature" },
        { icon: Leaf, title: "Sustainability", description: "Eco-friendly solutions for a better tomorrow" },
        { icon: Heart, title: "Community", description: "Building connections through meaningful experiences" },
      ]
    : [
        { icon: Wheat, title: "Ancient Grains", description: "Rediscovering millets, amaranth, and traditional cereals" },
        { icon: Flower, title: "Botanical Wisdom", description: "Harnessing Ayurvedic herbs and natural extracts" },
        { icon: Apple, title: "Native Fruits", description: "Celebrating indigenous fruits and their benefits" },
      ];

  const heritageText = isMagikPro
    ? "Rooted in the timeless wisdom of innovation, we draw inspiration from nature's perfect designs. Our heritage is built on the foundation of sustainable growth and meaningful connections, bridging the gap between ancient wisdom and modern needs."
    : "Rooted in the timeless wisdom of our ancestors, we draw inspiration from India's rich agricultural heritage. Our products celebrate native grains, herbs, and fruits that have nourished generations, bringing their natural goodness to modern tables.";

  return (
    <section className="py-20 bg-gradient-to-b from-white to-green-50/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-green-100 px-4 py-2 rounded-full mb-4">
            <Leaf size={16} className="text-green-600" />
            <span className="text-xs font-medium text-green-700">Our Heritage</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
            Rooted in <span style={{ color: brandColor }}>{isMagikPro ? 'Innovation' : 'Tradition'}</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {heritageText}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
          {heritageItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all border border-gray-100 group"
              >
                <div 
                  className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform"
                  style={{ background: `linear-gradient(135deg, ${brandColor}15 0%, ${brandColor}08 100%)` }}
                >
                  <Icon size={32} style={{ color: brandColor }} />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <div className="bg-gradient-to-r from-amber-50 to-yellow-50 rounded-2xl p-6 max-w-2xl mx-auto border border-amber-100">
            <p className="text-sm text-amber-800 italic">
              {isMagikPro 
                ? '"Innovation is not about creating something new, but about seeing what has always been there with fresh eyes."'
                : '"The food of our ancestors holds the key to our future health. We\'re simply bringing it back to your plate."'}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}