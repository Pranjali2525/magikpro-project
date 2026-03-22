// components/contact/ContactHero.tsx
'use client';

import { motion } from 'framer-motion';
import { Leaf, Sparkles, Heart, Flower2, Package } from 'lucide-react';

interface ContactHeroProps {
  theme: any;
  isMagikPro: boolean;
}

export default function ContactHero({ theme, isMagikPro }: ContactHeroProps) {
  const brandColor = isMagikPro ? '#2563EB' : '#059669';

  return (
    <section className="relative pt-16 pb-20 overflow-hidden bg-gradient-to-b from-green-50/40 to-white">
      {/* Natural Pattern Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10">
          <Leaf size={80} className="text-green-800" />
        </div>
        <div className="absolute bottom-10 right-10 rotate-45">
          <Leaf size={120} className="text-green-800" />
        </div>
        <div className="absolute top-40 right-40">
          <Flower2 size={60} className="text-green-600" />
        </div>
      </div>

      {/* Floating Natural Elements Animation */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-green-200/30"
            style={{
              width: Math.random() * 8 + 2,
              height: Math.random() * 8 + 2,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto"
        >
          {/* Natural Badge */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-100 to-emerald-100 rounded-full mb-6 shadow-sm"
          >
            <Leaf size={16} className="text-green-600" />
            <span className="text-sm font-medium text-green-700">No Preservatives • Pure Native Ingredients</span>
          </motion.div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-gray-900">
            Let's Connect{' '}
            <span className="relative">
              <span className="relative z-10" style={{ color: brandColor }}>Naturally</span>
              <motion.div
                className="absolute -bottom-2 left-0 right-0 h-2 bg-gradient-to-r from-green-300 to-emerald-300 rounded-full opacity-50"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              />
            </span>
          </h1>
          
          <p className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            We believe in pure, honest conversations. Whether you have questions about our natural products,
            need help with an order, or just want to share your wellness journey — we're here to listen.
          </p>

          {/* Natural Promise Badges */}
          <div className="flex flex-wrap justify-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-green-50 rounded-full border border-green-100 shadow-sm">
              <Heart size={14} className="text-green-600 fill-green-600" />
              <span className="text-sm font-medium text-green-700">No Added Preservatives</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-green-50 rounded-full border border-green-100 shadow-sm">
              <Sparkles size={14} className="text-green-600" />
              <span className="text-sm font-medium text-green-700">Pure Native Ingredients</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-green-50 rounded-full border border-green-100 shadow-sm">
              <Package size={14} className="text-green-600" />
              <span className="text-sm font-medium text-green-700">Jain-Friendly Product</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}