'use client';

import { motion } from 'framer-motion';
import { BrandIntro } from '../../types/home';
import { Award, Users, Package, TrendingUp, Shield, Clock } from 'lucide-react';

interface BrandIntroProps {
  intro: BrandIntro;
  theme: any;
}

export default function BrandIntroSection({ intro, theme }: BrandIntroProps) {
  const isMagikPro = theme.name === 'magikpro';

  const features = [
    { icon: Shield, label: '100% Authentic', desc: 'Genuine products guaranteed' },
    { icon: Clock, label: 'Fast Delivery', desc: '2-4 business days' },
    { icon: TrendingUp, label: 'Best Prices', desc: 'Price match guarantee' },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span 
              className="inline-block px-4 py-2 rounded-full text-sm font-medium mb-6"
              style={{ 
                backgroundColor: `${theme.primary}15`,
                color: theme.primary 
              }}
            >
              About {intro.title}
            </span>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              {intro.title}
            </h2>
            
            <div 
              className="w-24 h-1 rounded-full mb-8"
              style={{ backgroundColor: theme.primary }}
            />
            
            <p className="text-lg text-gray-600 leading-relaxed mb-10">
              {intro.description}
            </p>

            {/* Feature Pills */}
            <div className="flex flex-wrap gap-3 mb-12">
              {features.map((feature, idx) => (
                <div 
                  key={idx}
                  className="flex items-center space-x-2 px-4 py-2 bg-gray-50 rounded-full"
                >
                  <feature.icon size={16} style={{ color: theme.primary }} />
                  <span className="text-sm font-medium text-gray-700">{feature.label}</span>
                </div>
              ))}
            </div>

            {/* Stats - Modern Cards */}
            <div className="grid grid-cols-3 gap-6">
              <motion.div
                whileHover={{ y: -5 }}
                className="bg-linear-to-br from-gray-50 to-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex justify-center mb-3">
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${theme.primary}15` }}
                  >
                    <Award size={24} style={{ color: theme.primary }} />
                  </div>
                </div>
                <div className="text-3xl font-bold text-gray-900 text-center">{intro.yearsInBusiness}+</div>
                <div className="text-sm text-gray-500 text-center">Years of Trust</div>
              </motion.div>
              
              <motion.div
                whileHover={{ y: -5 }}
                className="bg-linear-to-br from-gray-50 to-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex justify-center mb-3">
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${theme.secondary}15` }}
                  >
                    <Users size={24} style={{ color: theme.secondary }} />
                  </div>
                </div>
                <div className="text-3xl font-bold text-gray-900 text-center">{intro.customers}</div>
                <div className="text-sm text-gray-500 text-center">Happy Customers</div>
              </motion.div>
              
              <motion.div
                whileHover={{ y: -5 }}
                className="bg-linear-to-br from-gray-50 to-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex justify-center mb-3">
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${theme.primary}15` }}
                  >
                    <Package size={24} style={{ color: theme.primary }} />
                  </div>
                </div>
                <div className="text-3xl font-bold text-gray-900 text-center">{intro.products}+</div>
                <div className="text-sm text-gray-500 text-center">Products</div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Image - More Dynamic */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <div className="aspect-4/4">
                {intro.image ? (
                  <img
                    src={intro.image}
                    alt={intro.title}
                    className="w-120 h-120 absolute left-12 top-10"
                  />
                ) : (
                  <div
                    className="w-full h-full"
                    style={{
                      background: `linear-gradient(135deg, ${theme.primary}30 0%, ${theme.secondary}30 100%)`,
                    }}
                  />
                )}
              </div>
              
              {/* Floating Card */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 3 }}
                className="absolute bottom-1 left-1 bg-white rounded-2xl shadow-xl p-4 max-w-50"
              >
                <div className="flex items-center space-x-3">
                  <div 
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: theme.primary }}
                  >
                    <span className="text-white font-bold text-xl">
                      {intro.products}+
                    </span>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Products</p>
                    <p className="font-semibold text-gray-900">Available Now</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Decorative elements */}
            <div
              className="absolute -top-6 -right-6 w-32 h-32 rounded-full blur-3xl opacity-30"
              style={{ backgroundColor: theme.primary }}
            />
            <div
              className="absolute -bottom-6 -left-6 w-40 h-40 rounded-full blur-3xl opacity-30"
              style={{ backgroundColor: theme.secondary }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}