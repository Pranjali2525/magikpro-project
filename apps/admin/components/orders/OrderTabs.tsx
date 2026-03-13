"use client";

import Image from "next/image";
import { Brand } from "@/types/brand.types";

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

  if (loading && brands.length === 0) {
    return (
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8">
          {[1, 2, 3].map((i) => (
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
        {/* All Tab */}
        <button
          onClick={() => onSelectBrand(null)}
          className={`
            py-4 px-1 border-b-2 font-medium text-sm transition-all duration-200 relative
            ${selectedBrand === null
              ? "border-blue-500 text-blue-600"
              : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }
          `}
        >
          <div className="flex items-center space-x-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            <span>All Orders</span>
            {counts?.all !== undefined && (
              <span className="ml-2 bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded-full">
                {counts.all}
              </span>
            )}
          </div>
        </button>

        {/* MagikPro Tab */}
        {magikproBrand && (
          <button
            onClick={() => onSelectBrand(magikproBrand)}
            className={`
              py-4 px-1 border-b-2 font-medium text-sm transition-all duration-200 relative
              ${selectedBrand?._id === magikproBrand._id
                ? "border-blue-500 text-blue-600"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }
            `}
          >
            <div className="flex items-center space-x-2">
              {magikproBrand.logo ? (
                <Image
                  src={magikproBrand.logo} 
                  alt={magikproBrand.name}
                  width={20}
                  height={20}
                  className="w-5 h-5 rounded-full"
                />
              ) : (
                <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center text-xs font-bold text-blue-600">
                  M
                </div>
              )}
              <span>{magikproBrand.name}</span>
              {counts?.magikpro !== undefined && (
                <span className="ml-2 bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded-full">
                  {counts.magikpro}
                </span>
              )}
            </div>
          </button>
        )}

        {/* Nutrinative Tab */}
        {nutrinativeBrand && (
          <button
            onClick={() => onSelectBrand(nutrinativeBrand)}
            className={`
              py-4 px-1 border-b-2 font-medium text-sm transition-all duration-200 relative
              ${selectedBrand?._id === nutrinativeBrand._id
                ? "border-blue-500 text-blue-600"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }
            `}
          >
            <div className="flex items-center space-x-2">
              {nutrinativeBrand.logo ? (
                <Image
                  src={nutrinativeBrand.logo} 
                  alt={nutrinativeBrand.name}
                  width={20}
                  height={20}
                  className="w-5 h-5 rounded-full"
                />
              ) : (
                <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center text-xs font-bold text-green-600">
                  N
                </div>
              )}
              <span>{nutrinativeBrand.name}</span>
              {counts?.nutrinative !== undefined && (
                <span className="ml-2 bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded-full">
                  {counts.nutrinative}
                </span>
              )}
            </div>
          </button>
        )}
      </nav>
    </div>
  );
}