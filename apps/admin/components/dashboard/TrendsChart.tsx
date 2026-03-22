// components/dashboard/TrendsChart.tsx
"use client";

import { TrendData } from "@/types/dashboard.types";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts";
import { TrendingUp, BarChart3 } from "lucide-react";

interface TrendsChartProps {
  data: TrendData[];
}

export default function TrendsChart({ data }: TrendsChartProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-xl border border-slate-100 ring-1 ring-slate-100/50">
          <p className="text-sm font-semibold text-slate-700 mb-3 border-b border-slate-100 pb-2">{label}</p>
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-8">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-500 shadow-sm shadow-blue-500/50" />
                <span className="text-xs font-medium text-slate-500">Orders</span>
              </div>
              <span className="text-sm font-bold text-slate-700 font-mono">{payload[0]?.value || 0}</span>
            </div>
            <div className="flex items-center justify-between gap-8">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-sm shadow-emerald-500/50" />
                <span className="text-xs font-medium text-slate-500">Revenue</span>
              </div>
              <span className="text-sm font-bold text-emerald-600 font-mono">{formatCurrency(payload[1]?.value || 0)}</span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  const hasData = data.some(d => d.orders > 0 || d.revenue > 0);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-indigo-50 rounded-xl text-indigo-600">
            <TrendingUp size={20} strokeWidth={2.5} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900">Performance Trends</h2>
            <p className="text-xs text-gray-500 font-medium mt-0.5">Weekly orders and revenue analysis</p>
          </div>
        </div>
        
        {/* Legend */}
        {hasData && (
          <div className="hidden sm:flex items-center gap-4 text-xs font-medium">
             <div className="flex items-center gap-1.5 text-slate-600 cursor-pointer">
                <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                Orders
             </div>
             <div className="flex items-center gap-1.5 text-slate-600 cursor-pointer">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                Revenue
             </div>
          </div>
        )}
      </div>
      
      {hasData ? (
        <div className="flex-1 w-full min-h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorOrders" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis 
                dataKey="displayDate" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#94a3b8', fontSize: 11 }}
                tickFormatter={(value) => value.split(',')[0]}
                dy={10}
              />
              <YAxis 
                yAxisId="left"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#94a3b8', fontSize: 11 }}
                domain={[0, 'auto']}
              />
              <YAxis 
                yAxisId="right"
                orientation="right"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#94a3b8', fontSize: 11 }}
                tickFormatter={(value) => {
                  if (value >= 1000) return `₹${(value/1000).toFixed(1)}k`;
                  return `₹${value}`;
                }}
                domain={[0, 'auto']}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area 
                yAxisId="left"
                type="monotone" 
                dataKey="orders" 
                stroke="#3B82F6" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorOrders)" 
                activeDot={{ r: 6, strokeWidth: 2, fill: '#3B82F6', stroke: '#fff' }}
                cursor="pointer"
              />
              <Area 
                yAxisId="right"
                type="monotone" 
                dataKey="revenue" 
                stroke="#10B981" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorRevenue)"
                activeDot={{ r: 6, strokeWidth: 2, fill: '#10B981', stroke: '#fff' }}
                cursor="pointer"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center text-center text-gray-500 min-h-[300px]">
          <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-gray-300 mb-4 border border-dashed">
            <BarChart3 size={28} />
          </div>
          <p className="text-gray-900 font-bold text-lg">No trend data</p>
          <p className="text-sm text-gray-500 mt-1">
            Performance metrics will appear here over time.
          </p>
        </div>
      )}
    </div>
  );
}