'use client';

import { motion } from 'framer-motion';
import { BrandIntro } from '../../types/home';
import { Award, Users, Package } from 'lucide-react';

interface BrandIntroProps {
  intro: BrandIntro;
  theme: any;
}

export default function BrandIntroSection({ intro, theme }: BrandIntroProps) {
  const isMagikPro = theme.name === 'magikpro';

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {intro.title}
            </h2>
            <div
              className="w-20 h-1 rounded mb-6"
              style={{ backgroundColor: theme.primary }}
            />
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              {intro.description}
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="flex justify-center mb-2">
                  <Award size={32} style={{ color: theme.primary }} />
                </div>
                <div className="text-2xl font-bold text-gray-900">{intro.yearsInBusiness}+</div>
                <div className="text-sm text-gray-500">Years of Trust</div>
              </div>
              <div className="text-center">
                <div className="flex justify-center mb-2">
                  <Users size={32} style={{ color: theme.secondary }} />
                </div>
                <div className="text-2xl font-bold text-gray-900">{intro.customers}</div>
                <div className="text-sm text-gray-500">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="flex justify-center mb-2">
                  <Package size={32} style={{ color: theme.primary }} />
                </div>
                <div className="text-2xl font-bold text-gray-900">{intro.products}+</div>
                <div className="text-sm text-gray-500">Products</div>
              </div>
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <div className="aspect-w-16 aspect-h-12">
                {intro.image ? (
                  <img
                    src={intro.image}
                    alt={intro.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div
                    className="w-full h-full"
                    style={{
                      background: `linear-gradient(135deg, ${theme.primary}20 0%, ${theme.secondary}20 100%)`,
                    }}
                  />
                )}
              </div>
            </div>

            {/* Decorative elements */}
            <div
              className="absolute -top-4 -right-4 w-24 h-24 rounded-full blur-2xl opacity-30"
              style={{ backgroundColor: theme.primary }}
            />
            <div
              className="absolute -bottom-4 -left-4 w-32 h-32 rounded-full blur-2xl opacity-30"
              style={{ backgroundColor: theme.secondary }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}