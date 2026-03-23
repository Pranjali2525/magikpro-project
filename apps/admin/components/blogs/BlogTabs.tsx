"use client";

import { Brand } from "@/types/brand.types";
import { motion } from "framer-motion";
import { Layers } from "lucide-react";

interface BlogTabsProps {
  brands: Brand[];
  selectedBrand: Brand | null;
  onSelectBrand: (brand: Brand) => void;
  loading?: boolean;
}

export default function BlogTabs({ brands, selectedBrand, onSelectBrand, loading = false }: BlogTabsProps) {
  
  if (loading && brands.length === 0) {
    return (
      <div className="flex gap-3 overflow-hidden pb-2">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-12 w-32 bg-slate-100 dark:bg-slate-800 rounded-2xl animate-pulse shrink-0" />
        ))}
      </div>
    );
  }

  if (!loading && brands.length === 0) {
    return (
      <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-900/20 border border-amber-100 dark:border-amber-800 text-amber-800 dark:text-amber-200 text-sm font-medium flex items-center gap-2">
        <Layers className="w-4 h-4" />
        No brands available. Please create a brand to manage blogs.
      </div>
    );
  }

  return (
    <div className="w-full overflow-x-auto no-scrollbar pb-2">
      <div className="flex space-x-3 p-1">
        {brands.map((brand) => {
          const isSelected = selectedBrand?._id === brand._id;
          
          return (
            <button
              key={brand._id}
              onClick={() => onSelectBrand(brand)}
              className={`
                relative px-5 py-3 rounded-2xl font-medium text-sm transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-blue-500 whitespace-nowrap flex items-center gap-3 group
                ${isSelected 
                  ? "text-white shadow-lg shadow-blue-500/30 scale-[1.02]" 
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-200 dark:hover:border-blue-800"
                }
              `}
            >
              {isSelected && (
                <motion.div
                  layoutId="activeBlogTab"
                  className="absolute inset-0 bg-linear-to-r from-blue-600 to-indigo-600 rounded-2xl"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}

              {!isSelected && (
                 <div className="absolute inset-0 rounded-2xl bg-slate-50 dark:bg-slate-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              )}
              
              <div className="relative z-10 flex items-center gap-2.5">
                {brand.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img 
                    src={brand.logo} 
                    alt={brand.name}
                    className={`w-5 h-5 rounded-full object-cover transition-all duration-300 ${isSelected ? 'ring-2 ring-white/30 scale-110' : 'grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110'}`}
                  />
                ) : (
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold transition-all duration-300 ${isSelected ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 group-hover:bg-white dark:group-hover:bg-slate-700'}`}>
                    {brand.name.charAt(0)}
                  </div>
                )}
                <span className="tracking-wide">{brand.name}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}