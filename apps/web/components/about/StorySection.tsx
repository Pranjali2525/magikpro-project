// components/about/StorySection.tsx
'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Leaf, Calendar, MapPin, Heart } from 'lucide-react';

interface StorySectionProps {
  brand: any;
  theme: any;
  isMagikPro: boolean;
}

export default function StorySection({ brand, theme, isMagikPro }: StorySectionProps) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const brandColor = isMagikPro ? '#2563EB' : '#059669';
  
  const story = isMagikPro
    ? `MagikPro was born from a vision to bridge the gap between ancient wisdom and modern innovation. 
    Our founders recognized that in an age of rapid technological advancement, we were losing touch with timeless principles. 
    The journey began with a simple question: How can we create solutions that are both cutting-edge and deeply rooted in human values?
    
    Today, MagikPro stands as a testament to that vision — crafting experiences that empower, inspire, and transform. 
    We believe that true innovation doesn't replace tradition; it builds upon it, creating something beautiful and enduring.`
    : `NutriNative was born from a vision to reconnect families with the nourishing wisdom of our ancestors. 
    Our founders saw that in the rush of modern life, we had lost touch with the foods that truly nurture us — the grains, herbs, and fruits that sustained generations before us.
    
    Today, we work directly with small farmers across India to source the finest traditional ingredients. 
    Every product is crafted in small batches, preserving the natural goodness that has kept our communities healthy for centuries. 
    We're not just creating products; we're reviving a legacy of wellness.`;

  const founderStory = isMagikPro
    ? "Our founder, inspired by a childhood surrounded by innovation and tradition, set out to create a brand that honors both. Starting with a small team of passionate creators, MagikPro has grown into a community of dreamers, builders, and believers in the power of thoughtful innovation."
    : "Our founder, inspired by her grandmother's kitchen wisdom and the vibrant local farms of her childhood, set out to create a brand that honors traditional Indian nutrition. Starting with a small batch of handcrafted snacks, NutriNative has grown into a movement celebrating India's rich food heritage.";

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Story Content */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Heart size={24} className="text-green-600" />
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Our <span style={{ color: brandColor }}>Journey</span>
              </h2>
            </div>
            <p className="text-lg text-gray-600 leading-relaxed mb-6 whitespace-pre-line">
              {story}
            </p>
            <div className="bg-green-50 rounded-xl p-6 mt-6 border border-green-100">
              <p className="text-gray-700 italic leading-relaxed">
                "{founderStory}"
              </p>
            </div>
            <div className="flex flex-wrap gap-4 mt-6 pt-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Calendar size={18} style={{ color: brandColor }} />
                </div>
                <p className="text-gray-700 text-sm">
                  <span className="font-semibold">Founded:</span> {brand?.about?.stats?.founded || '2020'}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <MapPin size={18} style={{ color: brandColor }} />
                </div>
                <p className="text-gray-700 text-sm">
                  <span className="font-semibold">Headquarters:</span> {brand?.address || (isMagikPro ? 'Mumbai, India' : 'Bangalore, India')}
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
              <div 
                className="aspect-[4/3] w-full"
                style={{
                  background: `linear-gradient(135deg, ${brandColor}15 0%, ${brandColor}05 100%)`,
                }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <Leaf size={80} className="opacity-20 mx-auto" style={{ color: brandColor }} />
                    <p className="mt-4 text-sm text-gray-500 font-medium">
                      {isMagikPro ? 'Innovation Meets Tradition' : 'Ancient Wisdom, Modern Wellness'}
                    </p>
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