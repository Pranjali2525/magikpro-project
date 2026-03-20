// components/dashboard/RevenueChart.tsx
"use client";

import { RevenueByBrand } from "@/types/dashboard.types";
import { useState } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Sector } from "recharts";
import { motion, AnimatePresence } from "framer-motion";
import { DollarSign, BarChart2 } from "lucide-react";

interface RevenueChartProps {
  data: RevenueByBrand[];
}

// Define a vibrant color palette
const COLORS = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6"];

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};


export default function RevenueChart({ data }: RevenueChartProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const totalRevenue = data.reduce((sum, item) => sum + item.revenue, 0);

  const onPieEnter = (_: any, index: number) => {
    setActiveIndex(index);
  };

  const onPieLeave = () => {
    setActiveIndex(null);
  };

  const activeData = activeIndex !== null ? data[activeIndex] : null;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex flex-col h-full">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2.5 bg-emerald-50 rounded-xl text-emerald-600">
          <span className="text-[20px] font-semibold">₹</span>
        </div>
        <div>
          <h2 className="text-lg font-bold text-gray-900">Revenue by Brand</h2>
          <p className="text-xs text-gray-500 font-medium mt-0.5">
            How your brands are performing
          </p>
        </div>
      </div>

      {data.length > 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center -mt-4">
          <div className="relative w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <defs>
                  {COLORS.map((color, index) => (
                    <radialGradient id={`gradient-${index}`} key={`gradient-${index}`}>
                      <stop offset="0%" stopColor={color} stopOpacity={0.8} />
                      <stop offset="100%" stopColor={color} stopOpacity={1} />
                    </radialGradient>
                  ))}
                </defs>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={90}
                  fill="#8884d8"
                  dataKey="revenue"
                  nameKey="brandName"
                  onMouseEnter={onPieEnter}
                  onMouseLeave={onPieLeave}
                  paddingAngle={2}
                  stroke="none"
                >
                  {data.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={`url(#gradient-${index % COLORS.length})`}
                      style={{ 
                        opacity: activeIndex === null ? 1 : (activeIndex === index ? 1 : 0.5),
                        cursor: 'pointer',
                        transition: 'opacity 0.2s ease-in-out'
                      }}
                    />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <AnimatePresence mode="wait">
                {activeData ? (
                  <motion.div
                    key={activeData.brandName}
                    initial={{ opacity: 0, scale: 0.8, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="text-center"
                  >
                    <p
                      className="text-2xl font-bold tracking-tighter"
                      style={{ color: COLORS[activeIndex!] }}
                    >
                      {formatCurrency(activeData.revenue)}
                    </p>
                    <p className="text-sm font-semibold text-gray-700">
                      {activeData.brandName}
                    </p>
                    <p className="text-xs text-gray-500">
                      ({((activeData.revenue / totalRevenue) * 100).toFixed(1)}%)
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="total"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.2 }}
                    className="text-center"
                  >
                    <p className="text-xs text-gray-500">Total Revenue</p>
                    <p className="text-3xl font-bold text-gray-800 tracking-tighter">
                      {formatCurrency(totalRevenue)}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="w-full mt-6 space-y-2 px-4">
            {data.map((item, index) => (
              <div
                key={item._id}
                className="flex items-center justify-between text-sm p-2 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
                onMouseEnter={() => onPieEnter(null, index)}
                onMouseLeave={onPieLeave}
              >
                <div className="flex items-center gap-2">
                  <div
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  />
                  <span className="font-medium text-gray-600">{item.brandName}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-bold text-gray-800 tabular-nums">
                    {formatCurrency(item.revenue)}
                  </span>
                  <span className="w-12 text-right font-medium text-gray-500 tabular-nums">
                    {((item.revenue / totalRevenue) * 100).toFixed(1)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center text-center text-gray-500">
          <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-gray-300 mb-4 border border-dashed">
            <BarChart2 size={28} />
          </div>
          <p className="text-gray-900 font-bold text-lg">No revenue data</p>
          <p className="text-sm text-gray-500 mt-1">
            Sales from your brands will appear here.
          </p>
        </div>
      )}
    </div>
  );
}