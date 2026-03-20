'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Zap, Leaf } from 'lucide-react';

interface BrandSwitchProps {
  theme: any;
  brand: string;
}

export default function BrandSwitch({ theme, brand }: BrandSwitchProps) {
  const isMagikPro = brand === 'magikpro';
  const otherBrand = isMagikPro ? 'nutrinative' : 'magikpro';
  const otherBrandName = isMagikPro ? 'NutriNative' : 'MagikPro';
  const otherBrandDomain = isMagikPro ? 'nutrinative.localhost:3000' : 'magikpro.localhost:3000';
  
  const Icon = isMagikPro ? Leaf : Zap;
  const bgGradient = isMagikPro 
    ? 'from-emerald-500 to-teal-600' 
    : 'from-blue-600 to-indigo-700';

  return (
    <section className="py-24 bg-linear-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden"
        >
          {/* Background Pattern */}
          <div className={`absolute inset-0 bg-linear-to-r ${bgGradient} opacity-95`} />
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1557683316-973673baf926?ixlib=rb-4.0.3&auto=format&fit=crop&w=2020&q=80')] bg-cover bg-center opacity-10" />
          
          {/* Content */}
          <div className="relative py-16 px-8 md:px-16 text-center text-white">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 200 }}
              className="flex justify-center mb-8"
            >
              <div className="w-20 h-20 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center">
                <Icon size={40} className="text-white" />
              </div>
            </motion.div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              {isMagikPro ? 'Looking for Natural Wellness?' : 'Need Tech Solutions?'}
            </h2>
            
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              {isMagikPro 
                ? 'Visit our sister brand NutriNative for premium organic nutrition products' 
                : 'Check out MagikPro for innovative tech solutions and digital products'}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href={`http://${otherBrandDomain}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center space-x-3 px-8 py-4 bg-white text-gray-900 rounded-full font-semibold hover:shadow-2xl transition-all transform hover:scale-105"
              >
                <span>Visit {otherBrandName}</span>
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
              </Link>
              
              <div className="flex items-center space-x-2 text-white/80">
                <span className="w-2 h-2 bg-white/60 rounded-full" />
                <span className="text-sm">Both brands under one family</span>
                <span className="w-2 h-2 bg-white/60 rounded-full" />
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-8 max-w-lg mx-auto mt-12 pt-8 border-t border-white/20">
              <div>
                <div className="text-2xl font-bold">10,000+</div>
                <div className="text-sm opacity-80">Happy Customers</div>
              </div>
              <div>
                <div className="text-2xl font-bold">500+</div>
                <div className="text-sm opacity-80">Products</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}