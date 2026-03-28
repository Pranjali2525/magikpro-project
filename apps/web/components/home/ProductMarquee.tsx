'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Coffee, Nut, Grape, Wheat, Sparkles, Droplets, Flame, Utensils, Leaf, Ban } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

// New data structure
interface Ingredient {
  name: string;
  icon: LucideIcon;
  suggestion?: string;
}

const magikproItems: Ingredient[] = [
  { name: 'Chocolate', icon: Droplets, suggestion: 'Kids Favourites' },
  { name: 'Coffee', icon: Coffee, suggestion: 'Great for mornings' },
  { name: 'Cho-Coffee', icon: Sparkles, suggestion: 'Best of both worlds' },
  { name: 'Jaggery', icon: Leaf, suggestion: 'Natural Sweetness' },
  { name: 'No Sugar', icon: Ban, suggestion: 'Zero added sugar' },
];

const nutrinativeItems: Ingredient[] = [
  { name: 'Dips', icon: Utensils, suggestion: 'Perfect for parties' },
  { name: 'Chutneys', icon: Leaf, suggestion: 'Adds a zesty kick' },
  { name: 'Spices', icon: Flame, suggestion: 'Elevate your dishes' },
  { name: 'Nuts', icon: Nut, suggestion: 'Healthy & crunchy' },
  { name: 'Seeds', icon: Grape, suggestion: 'Packed with nutrients' },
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
    <Link href="/products" className="shrink-0 flex flex-col items-center text-center w-28 mx-2 cursor-pointer group">
      <div
        className="w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 shadow-sm group-hover:shadow-lg group-hover:-translate-y-1 border border-gray-200 ring-1 ring-offset-2 ring-gray-200"
        style={{ backgroundColor: `${theme.primary}15` }} // Using theme color with opacity
      >
        <Icon className="w-6 h-6" style={{ color: theme.primary }} />
      </div>
      <p className="mt-2 text-xs font-semibold text-gray-800 transition-colors w-full px-1 group-hover:text-gray-900">{item.name}</p>
      {item.suggestion && (
        <p className="mt-1 text-[10px] text-gray-500 h-6 group-hover:text-gray-600">{item.suggestion}</p>
      )}
    </Link>
  );
};

export default function ProductMarquee({ theme, brand }: ProductMarqueeProps) {
  const activeItems = brand === 'magikpro' ? magikproItems : nutrinativeItems;
  // Duplicate the items enough times to create a seamless infinite loop on wide screens
  const marqueeItems = [...activeItems, ...activeItems, ...activeItems, ...activeItems];

  return (
    <section className="py-16 md:py-8 bg-white overflow-hidden border-y border-gray-100">
      

      <div className="flex">
        <motion.div
          className="flex"
          animate={{
            x: ['0%', '-50%'],
            transition: {
              ease: 'linear',
              duration: activeItems.length * 8, // Adjust duration for speed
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