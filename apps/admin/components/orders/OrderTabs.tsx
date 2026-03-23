"use client";

import Image from "next/image";
import { Brand } from "@/types/brand.types";
import { motion } from "framer-motion";
import { ShoppingCart, Package, LucideIcon } from "lucide-react";

interface OrderTabsProps {
  brands: Brand[];
  selectedBrand: Brand | null;
  onSelectBrand: (brand: Brand | null) => void;
  counts?: {
    all: number;
    magikpro: number;
    nutrinative: number;
  };
  loading?: boolean;
}

export default function OrderTabs({ 
  brands, 
  selectedBrand, 
  onSelectBrand,
  counts,
  loading = false 
}: OrderTabsProps) {
  
  const magikproBrand = brands.find(b => b.name === "MagikPro" || b.slug === "magikpro");
  const nutrinativeBrand = brands.find(b => b.name === "Nutrinative" || b.slug === "nutrinative");

  const tabs: {
    id: string;
    label: string;
    value: Brand | null;
    count: number | undefined;
    icon: LucideIcon | null;
  }[] = [
    {
      id: 'all',
      label: 'All Orders',
      value: null,
      count: counts?.all,
      icon: ShoppingCart
    }
  ];

  if (magikproBrand) {
    tabs.push({
      id: magikproBrand._id,
      label: magikproBrand.name,
      value: magikproBrand,
      count: counts?.magikpro,
      icon: null
    });
  }

  if (nutrinativeBrand) {
    tabs.push({
      id: nutrinativeBrand._id,
      label: nutrinativeBrand.name,
      value: nutrinativeBrand,
      count: counts?.nutrinative,
      icon: null
    });
  }

  if (loading && brands.length === 0) {
    return (
      <div className="flex gap-3 overflow-hidden pb-2">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-10 w-32 bg-slate-100 dark:bg-slate-800 rounded-xl animate-pulse shrink-0" />
        ))}
      </div>
    );
  }

  return (
    <div className="w-full overflow-x-auto no-scrollbar pb-2">
      <div className="flex space-x-3 p-1">
        {tabs.map((tab) => {
          const isSelected = selectedBrand?._id === tab.value?._id;
          
          return (
            <button
              key={tab.id}
              onClick={() => onSelectBrand(tab.value)}
              className={`
                relative px-5 py-3 rounded-2xl font-medium text-sm transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 whitespace-nowrap flex items-center gap-3 group
                ${isSelected 
                  ? "text-white shadow-xl shadow-indigo-500/25 scale-[1.02]" 
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-200 dark:hover:border-indigo-800"
                }
              `}
            >
              {isSelected && (
                <motion.div
                  layoutId="activeOrderTab"
                  className="absolute inset-0 bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 rounded-2xl"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}

              {!isSelected && (
                 <div className="absolute inset-0 rounded-2xl bg-slate-50 dark:bg-slate-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              )}
              
              <div className="relative z-10 flex items-center gap-2.5">
                {tab.value?.logo ? (
                  <Image
                    src={tab.value.logo} 
                    alt={tab.label}
                    width={20}
                    height={20}
                    className={`w-5 h-5 rounded-full object-cover transition-all duration-300 ${isSelected ? 'ring-2 ring-white/30 scale-110' : 'grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110'}`}
                  />
                ) : (
                  tab.icon ? (
                    <tab.icon className={`w-4.5 h-4.5 transition-colors duration-300 ${isSelected ? 'text-white' : 'text-slate-400 group-hover:text-indigo-500'}`} />
                  ) : (
                    <Package className={`w-4.5 h-4.5 transition-colors duration-300 ${isSelected ? 'text-white' : 'text-slate-400 group-hover:text-indigo-500'}`} />
                  )
                )}
                
                <span className="tracking-wide">{tab.label}</span>
                
                {tab.count !== undefined && (
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ml-1 tabular-nums transition-colors duration-300 ${
                    isSelected 
                      ? "bg-white/20 text-white backdrop-blur-md shadow-inner shadow-black/10" 
                      : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 group-hover:bg-white group-hover:shadow-sm"
                  }`}>
                    {tab.count}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}