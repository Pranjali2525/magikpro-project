"use client";

import { Brand } from "@/types/product.types";

interface ProductTabsProps {
  brands: Brand[];
  selectedBrand: Brand | null;
  onSelectBrand: (brand: Brand) => void;
   loading?: boolean;
}

export default function ProductTabs({ brands, selectedBrand, onSelectBrand,loading = false }: ProductTabsProps) {
  
    if (loading && brands.length === 0) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-yellow-800">
        No brands found. Please create brands first.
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
              py-4 px-1 border-b-2 font-medium text-sm transition-colors relative
              ${selectedBrand?._id === brand._id
                ? "border-blue-500 text-blue-600"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }
            `}
          >
            <div className="flex items-center space-x-2">
              {brand.logo && (
                // eslint-disable-next-line @next/next/no-img-element
                <img 
                  src={brand.logo} 
                  alt={brand.name}
                  className="w-5 h-5 rounded-full"
                />
              )}
              <span>{brand.name}</span>
            </div>
          </button>
        ))}
      </nav>
    </div>
  );
}