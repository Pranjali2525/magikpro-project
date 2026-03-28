'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

// New data structure
interface Ingredient {
  name: string;
  suggestion?: string;
}

type Brand = 'magikpro' | 'nutrinative';

const magikproItems: Ingredient[] = [
  { name: 'Chocolate', suggestion: 'Kids Favourites' },
  { name: 'Coffee', suggestion: 'Great for mornings' },
  { name: 'Cho-Coffee', suggestion: 'Best of both worlds' },
  { name: 'Jaggery', suggestion: 'Natural Sweetness' },
  { name: 'Organic', suggestion: 'Pure and Natural' },
];

const nutrinativeItems: Ingredient[] = [
  { name: 'Dips', suggestion: 'Perfect for parties' },
  { name: 'Organic', suggestion: 'Pure and Natural' },
  { name: 'Spices', suggestion: 'Elevate your dishes' },
  { name: 'Nuts', suggestion: 'Healthy & crunchy' },
  { name: 'Seeds', suggestion: 'Packed with nutrients' },
];

const logoMap: Record<Brand, Record<string, string>> = {
  magikpro: {
    'Chocolate': 'Chocolate.png',
    'Coffee': 'coffee.png',
    'Cho-Coffee': 'drink.png',
    'Jaggery': 'Jaggery.png',
    'Organic': 'organic.png',
  },
  nutrinative: {
    'Dips': 'dips.png',
    'Organic': 'organic.png',
    'Spices': 'Spices.png',
    'Nuts': 'nuts.png',
    'Seeds': 'Seeds.png',
  },
};

interface ProductMarqueeProps {
  theme: {
    primary: string;
  };
  brand: Brand;
}

const IngredientMarqueeItem = ({ item, theme, brand }: { item: Ingredient, theme: { primary: string }, brand: Brand }) => {
  const logoFile = logoMap[brand][item.name];
  return (
    <Link href="/products" className="shrink-0 flex flex-col items-center text-center w-28 mx-2 cursor-pointer group">
      <div
        className="w-25 h-25 flex items-center justify-center transition-all duration-300 group-hover:-translate-y-1"
      >
        <img src={`/logos/${brand}/${logoFile}`} alt={item.name} className="w-20 h-20 object-contain" />
      </div>
      <p className="mt-2 text-xs font-semibold text-gray-800 transition-colors w-full px-4 group-hover:text-gray-900">{item.name}</p>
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
            <IngredientMarqueeItem key={`${brand}-${item.name}-${index}`} item={item} theme={theme} brand={brand} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}