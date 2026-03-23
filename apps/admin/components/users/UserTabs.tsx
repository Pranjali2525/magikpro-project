// components/users/UserTabs.tsx
"use client";

import { Brand } from "@/types/brand.types";
import { motion } from "framer-motion";
import { Users } from "lucide-react";

interface UserTabsProps {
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

export default function UserTabs({ 
  brands, 
  selectedBrand, 
  onSelectBrand,
  counts,
  loading = false 
}: UserTabsProps) {
  
  const magikproBrand = brands.find(b => b.name === "MagikPro" || b.slug === "magikpro");
  const nutrinativeBrand = brands.find(b => b.name === "Nutrinative" || b.slug === "nutrinative");

  if (loading && brands.length === 0) {
    return (
      <div className="flex gap-2 p-1 bg-slate-100/50 rounded-xl border border-slate-200/50 w-fit mb-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-10 w-32 bg-slate-200 animate-pulse rounded-lg" />
        ))}
      </div>
    );
  }

  const tabs: {
    id: string;
    label: string;
    value: Brand | null;
    icon: any;
    count?: number;
  }[] = [
    {
      id: "all",
      label: "All Users",
      value: null,
      icon: <Users size={18} />,
      count: counts?.all,
    },
  ];

  if (magikproBrand) {
    tabs.push({
      id: magikproBrand._id,
      label: magikproBrand.name,
      value: magikproBrand,
      icon: magikproBrand.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img 
          src={magikproBrand.logo} 
          alt={magikproBrand.name}
          className="w-5 h-5 rounded-full object-cover"
        />
      ) : (
        <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center text-[10px] font-bold text-blue-600">
          M
        </div>
      ),
      count: counts?.magikpro,
    });
  }

  if (nutrinativeBrand) {
    tabs.push({
      id: nutrinativeBrand._id,
      label: nutrinativeBrand.name,
      value: nutrinativeBrand,
      icon: nutrinativeBrand.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img 
          src={nutrinativeBrand.logo} 
          alt={nutrinativeBrand.name}
          className="w-5 h-5 rounded-full object-cover"
        />
      ) : (
        <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center text-[10px] font-bold text-emerald-600">
          N
        </div>
      ),
      count: counts?.nutrinative,
    });
  }

  return (
    <div className="flex flex-wrap gap-2 p-1.5 bg-slate-100/80 backdrop-blur-md rounded-2xl border border-slate-200/60 w-fit mb-8 shadow-xs">
      {tabs.map((tab) => {
        const isSelected =
          (selectedBrand === null && tab.value === null) ||
          (selectedBrand?._id === tab.value?._id);

        return (
          <button
            key={tab.id}
            onClick={() => onSelectBrand(tab.value as Brand | null)}
            className={`
              relative flex items-center gap-2.5 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-blue-500/20 select-none
              ${isSelected ? "text-slate-800" : "text-slate-500 hover:text-slate-700 hover:bg-slate-200/50"}
            `}
          >
            {isSelected && (
              <motion.div
                layoutId="activeTab"
                className="absolute inset-0 bg-white rounded-xl shadow-sm border border-slate-200/50"
                initial={false}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
            
            <span className="relative z-10 flex items-center justify-center w-5 h-5">
                {tab.icon}
            </span>
            
            <span className="relative z-10">{tab.label}</span>
            
            {tab.count !== undefined && (
              <span 
                className={`
                  relative z-10 ml-1 px-2 py-0.5 rounded-full text-[10px] font-bold transition-colors
                  ${isSelected 
                    ? "bg-slate-100 text-slate-900" 
                    : "bg-slate-200/50 text-slate-500 group-hover:bg-slate-200"
                  }
                `}
              >
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}