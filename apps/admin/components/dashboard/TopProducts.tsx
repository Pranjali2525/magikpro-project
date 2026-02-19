// components/dashboard/TopProducts.tsx
"use client";

import { TopProduct } from "@/types/dashboard.types";

interface TopProductsProps {
  products: TopProduct[];
}

export default function TopProducts({ products }: TopProductsProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Top Products</h2>
      
      <div className="space-y-4">
        {products.map((product, index) => (
          <div key={product._id} className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-sm font-bold text-blue-600">
              #{index + 1}
            </div>
            
            {product.product?.images?.[0] ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={product.product.images[0]}
                alt={product.name}
                className="w-10 h-10 rounded-lg object-cover"
              />
            ) : (
              <div className="w-10 h-10 rounded-lg bg-gray-200 flex items-center justify-center">
                <span className="text-gray-500 text-xs">No img</span>
              </div>
            )}
            
            <div className="flex-1">
              <p className="font-medium text-gray-800">{product.name}</p>
              <p className="text-sm text-gray-600">{product.totalSold} units sold</p>
            </div>
            
            <div className="text-right">
              <p className="font-semibold text-gray-800">{formatCurrency(product.revenue)}</p>
              <p className="text-xs text-gray-500">Revenue</p>
            </div>
          </div>
        ))}

        {products.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No product sales data
          </div>
        )}
      </div>
    </div>
  );
}