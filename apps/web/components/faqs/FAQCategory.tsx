'use client';

import { motion } from 'framer-motion';
import { 
  HelpCircle, 
  ShoppingBag, 
  Truck, 
  RotateCcw, 
  CreditCard, 
  Package,
  Sparkles
} from 'lucide-react';

interface FAQCategoryProps {
  categories: Array<{
    id: string;
    name: string;
    slug: string;
    count: number;
  }>;
  selectedCategory: string;
  onSelectCategory: (slug: string) => void;
  theme: any;
}

export default function FAQCategory({ 
  categories, 
  selectedCategory, 
  onSelectCategory, 
  theme 
}: FAQCategoryProps) {
  const isMagikPro = theme.name === 'magikpro';

  const getCategoryIcon = (slug: string) => {
    switch (slug) {
      case 'general': return HelpCircle;
      case 'orders': return ShoppingBag;
      case 'shipping': return Truck;
      case 'returns': return RotateCcw;
      case 'payment': return CreditCard;
      case 'products': return Package;
      default: return Sparkles;
    }
  };

  const defaultCategories = [
    { id: 'all', name: 'All Questions', slug: 'all', count: categories.reduce((acc, cat) => acc + cat.count, 0) },
    ...categories
  ];

  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {defaultCategories.map((category, index) => {
        const Icon = getCategoryIcon(category.slug);
        const isSelected = selectedCategory === category.slug;

        return (
          <motion.button
            key={category.slug}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            onClick={() => onSelectCategory(category.slug)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all ${
              isSelected
                ? isMagikPro
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-emerald-600 text-white shadow-lg'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <Icon size={16} />
            <span className="text-sm font-medium">{category.name}</span>
            <span className={`text-xs px-2 py-0.5 rounded-full ${
              isSelected
                ? 'bg-white/20 text-white'
                : 'bg-gray-200 text-gray-600'
            }`}>
              {category.count}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}