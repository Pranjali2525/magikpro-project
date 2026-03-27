'use client';

import { motion } from 'framer-motion';
import { Coffee, Nut, Grape, Wheat, Sparkles, Droplets, Flame, Utensils, Leaf } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

// New data structure
interface Ingredient {
  name: string;
  icon: LucideIcon;
}

const magikproItems: Ingredient[] = [
  { name: 'Chocolate', icon: Droplets },
  { name: 'Coffee', icon: Coffee },
  { name: 'Cho-Coffee', icon: Sparkles },
  { name: 'Almonds', icon: Nut },
  { name: 'Vanilla', icon: Wheat },
];

const nutrinativeItems: Ingredient[] = [
  { name: 'Dips', icon: Utensils },
  { name: 'Chutneys', icon: Leaf },
  { name: 'Spices', icon: Flame },
  { name: 'Nuts', icon: Nut },
  { name: 'Seeds', icon: Grape },
];

interface ProductMarqueeProps {
  theme: {
    primary: string;
  };
  brand: string;
}

const IngredientMarqueeItem = ({ item, theme }: { item: Ingredient, theme: { primary: string } }) => {
  const Icon = item.icon;
  return (
    <div className="shrink-0 flex flex-col items-center text-center w-40 mx-4">
      <div 
        className="w-32 h-32 rounded-full flex items-center justify-center transition-all duration-300 shadow-sm hover:shadow-lg hover:scale-105 border border-gray-200"
        style={{ backgroundColor: `${theme.primary}15` }} // Using theme color with opacity
      >
        <Icon className="w-12 h-12" style={{ color: theme.primary }} />
      </div>
      <p className="mt-4 text-base font-semibold text-gray-800 transition-colors w-full px-1">{item.name}</p>
    </div>
  );
};

export default function ProductMarquee({ theme, brand }: ProductMarqueeProps) {
  const activeItems = brand === 'magikpro' ? magikproItems : nutrinativeItems;
  // Duplicate the items enough times to create a seamless infinite loop on wide screens
  const marqueeItems = [...activeItems, ...activeItems, ...activeItems, ...activeItems];

  return (
    <section className="py-16 md:py-20 bg-white overflow-hidden border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          
        </motion.div>
      </div>

      <div className="flex">
        <motion.div
          className="flex"
          animate={{
            x: ['0%', '-50%'],
            transition: {
              ease: 'linear',
              duration: activeItems.length * 5, // Adjust duration for speed
              repeat: Infinity,
            },
          }}
        >
          {marqueeItems.map((item, index) => (
            <IngredientMarqueeItem key={`${brand}-${item.name}-${index}`} item={item} theme={theme} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}