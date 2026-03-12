// components/banners/BannerTabs.tsx
"use client";

import { Brand } from "@/types/brand.types";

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
  loading = false 
}: BannerTabsProps) {
  
  if (loading && brands.length === 0) {
    return (
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8">
          {[1, 2].map((i) => (
            <div key={i} className="py-4 px-1">
              <div className="h-6 w-24 bg-gray-200 animate-pulse rounded"></div>
            </div>
          ))}
        </nav>
      </div>
    );
  }

  return (
    <div className="border-b border-gray-200">
      <nav className="flex space-x-8">
        {brands.map((brand) => (
          <button
            key={brand._id}
            onClick={() => onSelectBrand(brand)}
            className={`
              py-4 px-1 border-b-2 font-medium text-sm transition-all duration-200 relative
              ${selectedBrand?._id === brand._id
                ? "border-blue-500 text-blue-600"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }
            `}
          >
            <div className="flex items-center space-x-2">
              {brand.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img 
                  src={brand.logo} 
                  alt={brand.name}
                  className="w-5 h-5 rounded-full object-cover"
                />
              ) : (
                <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center text-xs font-bold text-blue-600">
                  {brand.name.charAt(0)}
                </div>
              )}
              <span>{brand.name}</span>
              {/* {counts && counts[brand._id] !== undefined && (
                <span className="ml-2 bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded-full">
                  {counts[brand._id]}
                </span>
              )} */}
            </div>
          </button>
        ))}
      </nav>
    </div>
  );
}