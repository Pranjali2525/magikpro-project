"use client";

import Image from "next/image";
import { Brand } from "@/types/brand.types";
import { motion } from "framer-motion";
import { Users, Layers, LucideIcon } from "lucide-react";

interface LeadTabsProps {
  brands: Brand[];
  selectedBrand: Brand | null;
  onSelectBrand: (brand: Brand | null) => void;
  counts?: Record<string, number>;
  loading?: boolean;
}

export default function LeadTabs({ 
  brands, 
  selectedBrand, 
  onSelectBrand,
  counts,
  loading = false 
}: LeadTabsProps) {
  const tabs: {
    id: string;
    label: string;
    value: Brand | null;
    count: number | undefined;
    icon?: LucideIcon | null;
  }[] = [
    {
      id: 'all',
      label: 'All Leads',
      value: null,
      count: counts?.all,
      icon: Users
    },
    ...brands.map(brand => ({
      id: brand._id,
      label: brand.name,
      value: brand,
      count: counts?.[brand._id],
      icon: null
    }))
  ];

  if (loading && brands.length === 0) {
    return (
      <div className="flex gap-3 overflow-hidden pb-2">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-12 w-32 bg-slate-100 dark:bg-slate-800 rounded-2xl animate-pulse shrink-0" />
        ))}
      </div>
    );
  }

  return (
    <div className="w-full overflow-x-auto no-scrollbar pb-1 pt-1">
      <div className="inline-flex p-1.5 bg-slate-50/80 dark:bg-slate-900/50 border border-slate-200/60 dark:border-slate-800 backdrop-blur-xl rounded-2xl shadow-sm">
        {tabs.map((tab) => {
          const isSelected = selectedBrand?._id === tab.value?._id;
          
          return (
            <button
              key={tab.id}
              onClick={() => onSelectBrand(tab.value)}
              className={`
                relative px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-blue-500 whitespace-nowrap flex items-center gap-2.5 group select-none min-w-[140px] justify-center
                ${isSelected 
                  ? "text-white shadow-md shadow-blue-500/25" 
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-white/60 dark:hover:bg-slate-800/60"
                }
              `}
            >
              {isSelected && (
                <motion.div
                  layoutId="activeLeadTab"
                  className="absolute inset-0 bg-linear-to-r from-blue-600 to-indigo-600 rounded-xl"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}

              <div className="relative z-10 flex items-center gap-2.5">
                {tab.value?.logo ? (
                  <Image
                    src={tab.value.logo} 
                    alt={tab.label}
                    width={20}
                    height={20}
                    className={`w-5 h-5 rounded-full object-cover transition-all duration-300 ${isSelected ? 'ring-2 ring-white/30' : 'grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100'}`}
                  />
                ) : (
                  tab.icon ? (
                    <tab.icon className={`w-4.5 h-4.5 transition-colors duration-300 ${isSelected ? 'text-white' : 'text-slate-400 group-hover:text-blue-500'}`} />
                  ) : (
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold transition-all duration-300 ${isSelected ? 'bg-white/20 text-white' : 'bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700'}`}>
                      {tab.label.charAt(0)}
                    </div>
                  )
                )}
                
                <span>{tab.label}</span>
                
                {tab.count !== undefined && (
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ml-1 tabular-nums transition-colors duration-300 ${
                    isSelected 
                      ? "bg-white/20 text-white backdrop-blur-md shadow-inner shadow-black/10" 
                      : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700"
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