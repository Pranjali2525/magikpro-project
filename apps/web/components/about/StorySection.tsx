// components/about/StorySection.tsx
'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Calendar, MapPin, Heart, Award, Target, Shield, TrendingUp, Users } from 'lucide-react';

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
  
  // First Paragraph - Beginning
  const storyFirst = isMagikPro
    ? `MagikPro was born from a vision to bridge the gap between ancient wisdom and modern innovation. 
    Our founders recognized that in an age of rapid technological advancement, we were losing touch with timeless principles. 
    The journey began with a simple question: How can we create solutions that are both cutting-edge and deeply rooted in human values?`
    : `NutriNative was born from a vision to reconnect families with the nourishing wisdom of our ancestors. 
    Our founders saw that in the rush of modern life, we had lost touch with the foods that truly nurture us — the grains, herbs, and fruits that sustained generations before us.`;

  // Second Paragraph - Journey
  const storySecond = isMagikPro
    ? `Today, MagikPro stands as a testament to that vision — crafting experiences that empower, inspire, and transform. 
    We believe that true innovation doesn't replace tradition; it builds upon it, creating something beautiful and enduring. 
    Our team of dedicated professionals works tirelessly to bring you solutions that honor the past while embracing the future.`
    : `Today, we work directly with small farmers across India to source the finest traditional ingredients. 
    Every product is crafted in small batches, preserving the natural goodness that has kept our communities healthy for centuries. 
    We're not just creating products; we're reviving a legacy of wellness.`;

  // Third Paragraph - Vision
  const storyThird = isMagikPro
    ? `From humble beginnings to becoming a trusted name in innovation, our journey has been one of continuous learning and growth. 
    We've embraced challenges as opportunities, turning obstacles into stepping stones. 
    Every milestone we achieve is a testament to our unwavering commitment to excellence and our deep respect for the wisdom that came before us.`
    : `From our roots in traditional farming communities to becoming a trusted name in natural nutrition, our journey has been guided by respect for nature. 
    We've partnered with over 200 small farmers, supported sustainable agriculture, and brought the goodness of traditional Indian nutrition to modern homes. 
    Our commitment to purity and authenticity remains unwavering.`;

  // Fourth Paragraph - Mission
  const storyFourth = isMagikPro
    ? `Our mission is to democratize innovation, making cutting-edge technology accessible to everyone while maintaining the human touch. 
    We strive to create solutions that not only solve problems but also enrich lives and communities. 
    By combining ancient wisdom with modern technology, we're building a future where progress and humanity go hand in hand.`
    : `Our mission is to make pure, natural, and preservative-free nutrition accessible to every Indian household. 
    We work tirelessly to preserve traditional food knowledge, support sustainable farming practices, and bring the goodness of nature to your table. 
    Every product we create is a step towards a healthier, more connected world.`;

  const founderStory = isMagikPro
    ? "Our founder, inspired by a childhood surrounded by innovation and tradition, set out to create a brand that honors both. Starting with a small team of passionate creators, MagikPro has grown into a community of dreamers, builders, and believers in the power of thoughtful innovation."
    : "Our founder, inspired by her grandmother's kitchen wisdom and the vibrant local farms of her childhood, set out to create a brand that honors traditional Indian nutrition. Starting with a small batch of handcrafted snacks, NutriNative has grown into a movement celebrating India's rich food heritage.";

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* SECTION 1: Text Left, Image Right - Beginning */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Text Content - Left */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Heart size={24} className="text-green-600" />
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Our <span style={{ color: brandColor }}>Beginning</span>
              </h2>
            </div>
            <p className="text-lg text-gray-600 leading-relaxed whitespace-pre-line">
              {storyFirst}
            </p>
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

          {/* Image - Right (Beginning Photo) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/beginning.jpg"
                alt="Our Beginning"
                className="w-full h-full object-cover aspect-[4/3]"
              />
            </div>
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

        {/* SECTION 2: Image Left, Text Right - Journey */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Image - Left (Journey Photo) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative order-1 lg:order-1"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/journey.jpg"
                alt="Our Journey"
                className="w-full h-full object-cover aspect-[4/3]"
              />
            </div>
            <div 
              className="absolute -top-4 -right-4 w-24 h-24 rounded-full blur-2xl opacity-30"
              style={{ backgroundColor: brandColor }}
            />
            <div 
              className="absolute -bottom-4 -left-4 w-32 h-32 rounded-full blur-2xl opacity-30"
              style={{ backgroundColor: brandColor }}
            />
          </motion.div>

          {/* Text Content - Right */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-2"
          >
            <div className="flex items-center gap-2 mb-4">
              <Award size={24} className="text-green-600" />
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Our <span style={{ color: brandColor }}>Journey</span>
              </h2>
            </div>
            <p className="text-lg text-gray-600 leading-relaxed whitespace-pre-line">
              {storySecond}
            </p>
            <div className="bg-green-50 rounded-xl p-6 mt-6 border border-green-100">
              <p className="text-gray-700 italic leading-relaxed">
                "{founderStory}"
              </p>
            </div>
          </motion.div>
        </div>

        {/* SECTION 3: Text Left, Image Right - Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Text Content - Left */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Target size={24} className="text-green-600" />
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Our <span style={{ color: brandColor }}>Vision</span>
              </h2>
            </div>
            <p className="text-lg text-gray-600 leading-relaxed whitespace-pre-line">
              {storyThird}
            </p>
            <div className="flex items-center gap-2 mt-6 text-green-600">
              <TrendingUp size={18} />
              <span className="text-sm">Building a better tomorrow, together</span>
            </div>
          </motion.div>

          {/* Image - Right (Vision Photo) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/vission.jpg"
                alt="Our Vision"
                className="w-full h-full object-cover aspect-[4/3]"
              />
            </div>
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

        {/* SECTION 4: Image Left, Text Right - Mission */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image - Left (Mission Photo) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative order-1 lg:order-1"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/mission.jpg"
                alt="Our Mission"
                className="w-full h-full object-cover aspect-[4/3]"
              />
            </div>
            <div 
              className="absolute -top-4 -right-4 w-24 h-24 rounded-full blur-2xl opacity-30"
              style={{ backgroundColor: brandColor }}
            />
            <div 
              className="absolute -bottom-4 -left-4 w-32 h-32 rounded-full blur-2xl opacity-30"
              style={{ backgroundColor: brandColor }}
            />
          </motion.div>

          {/* Text Content - Right */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-2"
          >
            <div className="flex items-center gap-2 mb-4">
              <Shield size={24} className="text-green-600" />
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Our <span style={{ color: brandColor }}>Mission</span>
              </h2>
            </div>
            <p className="text-lg text-gray-600 leading-relaxed whitespace-pre-line">
              {storyFourth}
            </p>
            <div className="flex items-center gap-2 mt-6 text-green-600">
              <Users size={18} />
              <span className="text-sm">Committed to making a difference</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}