"use client";

import { Brand } from "@/types/product.types";
import { motion } from "framer-motion";
import { Package, Store } from "lucide-react";

interface ProductTabsProps {
  brands: Brand[];
  selectedBrand: Brand | null;
  onSelectBrand: (brand: Brand) => void;
   loading?: boolean;
}

export default function ProductTabs({ brands, selectedBrand, onSelectBrand, loading = false }: ProductTabsProps) {
  
  if (loading && brands.length === 0) {
    return (
      <div className="flex gap-3 overflow-hidden pb-2">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-10 w-32 bg-slate-100 dark:bg-slate-800 rounded-xl animate-pulse shrink-0" />
        ))}
      </div>
    );
  }

  if (!loading && brands.length === 0) {
    return (
      <div className="p-4 bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 rounded-xl border border-amber-200 dark:border-amber-800 text-sm font-medium flex items-center gap-2">
        <Store className="w-4 h-4" />
        No brands found. Please create a brand to get started.
      </div>
    );
  }

  return (
    <div className="w-full overflow-x-auto no-scrollbar pb-2">
      <div className="flex space-x-2">
        {brands.map((brand) => {
          const isSelected = selectedBrand?._id === brand._id;
          
          return (
            <button
              key={brand._id}
              onClick={() => onSelectBrand(brand)}
              className={`
                relative px-4 py-2.5 rounded-xl font-medium text-sm transition-all outline-none focus-visible:ring-2 focus-visible:ring-blue-500 whitespace-nowrap flex items-center gap-2.5
                ${isSelected 
                  ? "text-white shadow-md shadow-blue-500/25" 
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                }
              `}
            >
              {isSelected && (
                <motion.div
                  layoutId="activeBrandPill"
                  className="absolute inset-0 bg-blue-600 rounded-xl"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              
              <div className="relative z-10 flex items-center gap-2">
                {brand.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img 
                    src={brand.logo} 
                    alt={brand.name}
                    className={`w-5 h-5 rounded-full object-cover ${isSelected ? 'ring-1 ring-white/30' : 'grayscale opacity-70'}`}
                  />
                ) : (
                  <Package className={`w-4 h-4 ${isSelected ? 'text-blue-100' : 'text-slate-400'}`} />
                )}
                <span>{brand.name}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}