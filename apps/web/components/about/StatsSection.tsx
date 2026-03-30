// components/about/StatsSection.tsx
'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Calendar, Users, Package, Briefcase, Leaf, TrendingUp, Award, Sparkles } from 'lucide-react';

interface StatsSectionProps {
  brand: any;
  theme: any;
  isMagikPro: boolean;
}

export default function StatsSection({ brand, theme, isMagikPro }: StatsSectionProps) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const brandColor = isMagikPro ? '#2563EB' : '#059669';
  
  const stats = [
    { 
      label: 'Founded', 
      value: brand?.about?.stats?.founded || '2020', 
      icon: Calendar,
      description: 'Years of Trust',
      gradient: 'from-blue-500 to-indigo-600'
    },
    { 
      label: 'Happy Customers', 
      value: brand?.about?.stats?.customers || '10,000+', 
      icon: Users,
      description: 'Loving Our Products',
      gradient: 'from-green-500 to-emerald-600'
    },
    { 
      label: 'Products', 
      value: brand?.about?.stats?.products || '500+', 
      icon: Package,
      description: 'Natural Choices',
      gradient: 'from-amber-500 to-orange-600'
    },
    { 
      label: 'Team Members', 
      value: brand?.about?.stats?.employees || '50+', 
      icon: Briefcase,
      description: 'Passionate People',
      gradient: 'from-purple-500 to-pink-600'
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-green-400 blur-3xl" />
        <div className="absolute bottom-20 right-10 w-80 h-80 rounded-full bg-blue-400 blur-3xl" />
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
            <span className="text-sm font-medium text-green-700">Our Impact</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            By the <span style={{ color: brandColor }}>Numbers</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-green-400 to-green-600 rounded-full mx-auto" />
          <p className="text-gray-600 max-w-2xl mx-auto mt-4">
            The numbers that tell our story of natural excellence and customer satisfaction
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div 
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-transparent"
              >
                {/* Icon Container */}
                <div 
                  className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300"
                  style={{ 
                    background: `linear-gradient(135deg, ${brandColor}15 0%, ${brandColor}08 100%)`,
                  }}
                >
                  <Icon size={36} style={{ color: brandColor }} strokeWidth={1.5} />
                </div>
                
                {/* Value */}
                <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-1">
                  {stat.value}
                </div>
                
                {/* Label */}
                <div className="text-sm font-semibold text-gray-700 mb-2">
                  {stat.label}
                </div>
                
                {/* Description */}
                <div className="text-xs text-gray-400">
                  {stat.description}
                </div>

                {/* Decorative Line */}
                <div 
                  className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-12 h-0.5 rounded-full transition-all duration-300 group-hover:w-20"
                  style={{ backgroundColor: brandColor }}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Additional Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12 flex flex-wrap justify-center gap-6"
        >
          <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-full">
            <TrendingUp size={16} className="text-green-600" />
            <span className="text-sm text-gray-600">Growing 50% Year over Year</span>
          </div>
          <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-full">
            <Award size={16} className="text-green-600" />
            <span className="text-sm text-gray-600">100% Customer Satisfaction</span>
          </div>
          <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-full">
            <Sparkles size={16} className="text-green-600" />
            <span className="text-sm text-gray-600">Trusted by Thousands</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}