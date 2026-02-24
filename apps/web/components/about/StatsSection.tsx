'use client';

import { Brand } from '../../types/brand';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Calendar, Users, Package, Briefcase } from 'lucide-react';

interface StatsSectionProps {
  brand: Brand;
}

export default function StatsSection({ brand }: StatsSectionProps) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const stats = [
    { label: 'Founded', value: brand.about.stats.founded, icon: Calendar },
    { label: 'Happy Customers', value: brand.about.stats.customers, icon: Users },
    { label: 'Products', value: brand.about.stats.products, icon: Package },
    { label: 'Team Members', value: brand.about.stats.employees, icon: Briefcase },
  ];

  return (
    <section 
      className="py-16"
      style={{
        background: `linear-gradient(135deg, ${brand.primaryColor} 0%, ${brand.secondaryColor} 100%)`,
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div 
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center text-white"
              >
                <Icon size={40} className="mx-auto mb-4 opacity-90" />
                <div className="text-4xl font-bold mb-2">{stat.value}</div>
                <div className="text-lg opacity-90">{stat.label}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}