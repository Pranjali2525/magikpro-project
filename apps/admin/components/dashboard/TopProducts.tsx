// components/dashboard/TopProducts.tsx
"use client";

import { TopProduct } from "@/types/dashboard.types";
import { Award, Crown, Medal, PackageSearch } from "lucide-react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

interface TopProductsProps {
  products: TopProduct[];
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
};

const podiumColors = {
  0: { // Gold
    bg: 'bg-gradient-to-br from-amber-300 to-yellow-500',
    text: 'text-yellow-900',
    shadow: 'shadow-yellow-500/30',
    icon: <Crown size={20} className="text-yellow-600" />,
  },
  1: { // Silver
    bg: 'bg-gradient-to-br from-slate-200 to-gray-400',
    text: 'text-slate-800',
    shadow: 'shadow-gray-500/30',
    icon: <Medal size={20} className="text-slate-600" />,
  },
  2: { // Bronze
    bg: 'bg-gradient-to-br from-orange-300 to-amber-500',
    text: 'text-orange-900',
    shadow: 'shadow-orange-500/30',
    icon: <Medal size={20} className="text-orange-600" />,
  }
};

export default function TopProducts({ products }: TopProductsProps) {
  const router = useRouter();
  const topThree = products.slice(0, 3);
  const rest = products.slice(3);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex flex-col h-full">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 bg-amber-50 rounded-xl text-amber-600">
          <Award size={20} strokeWidth={2.5} />
        </div>
        <div>
          <h2 className="text-lg font-bold text-gray-900">Top Selling Products</h2>
          <p className="text-xs text-gray-500 font-medium mt-0.5">Based on total revenue generated</p>
        </div>
      </div>
      
      {products.length > 0 ? (
        <div className="flex-1 flex flex-col">
          {/* Podium for Top 3 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {topThree.map((product, index) => {
              const theme = podiumColors[index as keyof typeof podiumColors];
              return (
                <motion.div
                  key={product._id}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: index * 0.1, type: 'spring', stiffness: 100 }}
                  onClick={() => router.push(`/products/${product._id}/view`)}
                  className={`relative p-4 rounded-2xl border border-black/5 overflow-hidden ${theme.bg} ${theme.text} shadow-lg ${theme.shadow} cursor-pointer`}
                >
                  <div className="absolute top-3 right-3 p-1.5 bg-white/30 rounded-full backdrop-blur-sm">
                    {theme.icon}
                  </div>
                  <div className="flex items-center gap-3">
                    {product.product?.images?.[0] ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={product.product.images[0]}
                        alt={product.name}
                        className="w-12 h-12 rounded-xl object-cover border-2 border-white/50 shadow-md"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-xl bg-white/30 flex items-center justify-center text-sm font-bold">
                        {product.name.charAt(0)}
                      </div>
                    )}
                    <div>
                      <p className="font-bold text-sm leading-tight line-clamp-2">{product.name}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex justify-between items-end">
                    <div className="text-left">
                      <p className="text-xs opacity-80 font-medium">Revenue</p>
                      <p className="font-bold text-lg leading-tight tracking-tight">{formatCurrency(product.revenue)}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs opacity-80 font-medium">Sold</p>
                      <p className="font-bold text-lg leading-tight tracking-tight">{product.totalSold}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* List for the rest */}
          {rest.length > 0 && (
            <div className="flex-1 space-y-2">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-2 mb-2">Also popular</p>
              {rest.map((product, index) => (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: (topThree.length + index) * 0.05 }}
                  key={product._id}
                  onClick={() => router.push(`/products/${product._id}/view`)}
                  className="flex items-center space-x-4 p-3 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  <div className="w-8 text-center text-sm font-semibold text-gray-400">
                    #{index + 4}
                  </div>
                  
                  {product.product?.images?.[0] ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={product.product.images[0]}
                      alt={product.name}
                      className="w-10 h-10 rounded-lg object-cover"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-gray-400 text-xs">
                      Img
                    </div>
                  )}
                  
                  <div className="flex-1">
                    <p className="font-semibold text-sm text-gray-800 line-clamp-1">{product.name}</p>
                    <p className="text-xs text-gray-500">{product.totalSold} units sold</p>
                  </div>
                  
                  <div className="text-right">
                    <p className="font-semibold text-sm text-gray-800">{formatCurrency(product.revenue)}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center text-center text-gray-500">
          <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-gray-300 mb-4 border border-dashed">
            <PackageSearch size={28} />
          </div>
          <p className="text-gray-900 font-bold text-lg">No product sales data</p>
          <p className="text-sm text-gray-500 mt-1">
            Top selling products will be listed here.
          </p>
        </div>
      )}
    </div>
  );
}