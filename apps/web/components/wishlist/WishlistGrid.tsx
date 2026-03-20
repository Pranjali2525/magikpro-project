'use client';

import { WishlistItem } from '../../types/wishlist';
import { AnimatePresence } from 'framer-motion';
import WishlistCard from './WishlistCard';
import WishlistSkeleton from './WishlistSkeleton';

interface WishlistGridProps {
  items: WishlistItem[];
  isLoading: boolean;
  theme: any;
}

export default function WishlistGrid({ items, isLoading, theme }: WishlistGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <WishlistSkeleton key={i} />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      <AnimatePresence>
        {items.map((item, index) => (
          <WishlistCard 
            key={item.productId} 
            item={item} 
            index={index} 
            theme={theme} 
          />
        ))}
      </AnimatePresence>
    </div>
  );
}