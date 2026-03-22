// components/banners/BannerTabs.tsx
"use client";

import { Brand } from "@/types/brand.types";
import { motion } from "framer-motion";
import { Building2 } from "lucide-react";

interface BannerTabsProps {
  brands: Brand[];
  selectedBrand: Brand | null;
  onSelectBrand: (brand: Brand) => void;
  counts?: {
    [key: string]: number;
  };
  loading?: boolean;
}

export default function BannerTabs({
  brands,
  selectedBrand,
  onSelectBrand,
  counts,
  loading = false,
}: BannerTabsProps) {

  /* ---------- Skeleton ---------- */
  if (loading && brands.length === 0) {
    return (
      <div className="flex gap-3 overflow-hidden py-2 px-1">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-11 w-32 bg-slate-100 rounded-xl animate-pulse shrink-0"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="relative group/tabs">
      {/* Fade edges - Corrected gradient syntax */}
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-white via-white/80 to-transparent z-20" />

      {/* Scroll container */}
      <div className="overflow-x-auto no-scrollbar py-4 -my-2 px-2 -mx-2">
        <nav className="flex items-center gap-3 w-max min-w-full px-4">
          {brands.map((brand) => {
            const isActive = selectedBrand?._id === brand._id;

            return (
              <button
                key={brand._id}
                onClick={() => onSelectBrand(brand)}
                className={`
                  relative px-5 py-3 rounded-2xl text-sm font-bold tracking-wide
                  flex items-center gap-3 shrink-0
                  transition-all duration-500 ease-out
                  focus-visible:ring-4 focus-visible:ring-indigo-500/20 outline-none
                  group/item
                  ${
                    isActive
                      ? "text-white shadow-lg shadow-indigo-500/25 scale-[1.02]"
                      : "text-slate-500 hover:text-slate-900 bg-white border border-slate-100 hover:border-slate-200 hover:shadow-md hover:-translate-y-0.5"
                  }
                `}
              >
                {/* Active Background */}
                {isActive && (
                  <motion.div
                    layoutId="activeBrandTab"
                    className="absolute inset-0 rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-600"
                    initial={false}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 30,
                    }}
                  />
                )}

                {/* Content */}
                <div className="relative z-10 flex items-center gap-2.5">
                  {brand.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={brand.logo}
                      alt={brand.name}
                      className={`
                        w-6 h-6 rounded-full object-cover border-2
                        transition-all duration-300
                        ${
                          isActive
                            ? "border-white/30"
                            : "border-slate-100 group-hover/item:border-slate-200"
                        }
                      `}
                    />
                  ) : (
                    <div
                      className={`
                        w-6 h-6 rounded-full flex items-center justify-center
                        transition-colors duration-300
                        ${
                          isActive
                            ? "bg-white/20 text-white"
                            : "bg-slate-100 text-slate-400 group-hover/item:bg-slate-200 group-hover/item:text-slate-600"
                        }
                      `}
                    >
                      <Building2 size={14} strokeWidth={2.5} />
                    </div>
                  )}

                  <span className="whitespace-nowrap">
                    {brand.name}
                  </span>

                  {counts && counts[brand._id] !== undefined && counts[brand._id] > 0 && (
                    <span
                      className={`
                        text-[10px] px-2 py-0.5 rounded-full font-extrabold
                        transition-colors duration-300
                        ${
                          isActive
                            ? "bg-white/20 text-white shadow-inner"
                            : "bg-slate-100 text-slate-500 group-hover/item:bg-slate-200"
                        }
                      `}
                    >
                      {counts[brand._id]}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}