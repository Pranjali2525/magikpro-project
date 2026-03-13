// components/users/UserTabs.tsx
"use client";

import { Brand } from "@/types/brand.types";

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
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <span>All Users</span>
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
                // eslint-disable-next-line @next/next/no-img-element
                <img 
                  src={magikproBrand.logo} 
                  alt={magikproBrand.name}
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
                // eslint-disable-next-line @next/next/no-img-element
                <img 
                  src={nutrinativeBrand.logo} 
                  alt={nutrinativeBrand.name}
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