// components/dashboard/StatCard.tsx
"use client";

import { ArrowUp, ArrowDown } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color: string; // Expects a Tailwind background color class, e.g., "bg-blue-500"
  trend?: {
    value: number;
    isPositive: boolean;
  };
  subtitle?: string;
}

// Maps a Tailwind background class to a theme key
const mapColorToTheme = (colorClass: string): string => {
  if (colorClass.includes("blue")) return "blue";
  if (colorClass.includes("emerald") || colorClass.includes("green")) return "emerald";
  if (colorClass.includes("amber") || colorClass.includes("yellow")) return "amber";
  if (colorClass.includes("rose") || colorClass.includes("red")) return "rose";
  if (colorClass.includes("indigo")) return "indigo";
  if (colorClass.includes("purple")) return "purple";
  return "slate"; // Default theme
};

const colorThemes = {
  blue: {
    iconBg: "bg-blue-100",
    iconText: "text-blue-600",
    border: "hover:border-blue-200",
    shadow: "hover:shadow-blue-500/10",
  },
  emerald: {
    iconBg: "bg-emerald-100",
    iconText: "text-emerald-600",
    border: "hover:border-emerald-200",
    shadow: "hover:shadow-emerald-500/10",
  },
  amber: {
    iconBg: "bg-amber-100",
    iconText: "text-amber-600",
    border: "hover:border-amber-200",
    shadow: "hover:shadow-amber-500/10",
  },
  rose: {
    iconBg: "bg-rose-100",
    iconText: "text-rose-600",
    border: "hover:border-rose-200",
    shadow: "hover:shadow-rose-500/10",
  },
  indigo: {
    iconBg: "bg-indigo-100",
    iconText: "text-indigo-600",
    border: "hover:border-indigo-200",
    shadow: "hover:shadow-indigo-500/10",
  },
  purple: {
    iconBg: "bg-purple-100",
    iconText: "text-purple-600",
    border: "hover:border-purple-200",
    shadow: "hover:shadow-purple-500/10",
  },
  slate: {
    iconBg: "bg-slate-100",
    iconText: "text-slate-600",
    border: "hover:border-slate-200",
    shadow: "hover:shadow-slate-500/10",
  },
};

const gridPatternSvg = `<svg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M0 0.5H40" stroke="#000000" stroke-opacity="0.1" stroke-width="0.5"/><path d="M0.5 0V40" stroke="#000000" stroke-opacity="0.1" stroke-width="0.5"/></svg>`;
const bgUrl = `url("data:image/svg+xml,${encodeURIComponent(gridPatternSvg)}")`;

export default function StatCard({ title, value, icon, color, trend, subtitle }: StatCardProps) {
  const themeKey = mapColorToTheme(color);
  const theme = colorThemes[themeKey as keyof typeof colorThemes] || colorThemes.slate;

  return (
    <div
      className={`group relative bg-white rounded-2xl p-6 border border-slate-100 shadow-sm transition-all duration-300 overflow-hidden ${theme.border} ${theme.shadow} cursor-pointer hover:shadow-lg`}
    >
      {/* Shine Effect */}
      <div className="absolute top-0 -left-full w-full h-full bg-linear-to-r from-transparent via-white/40 to-transparent transition-all duration-700 ease-in-out group-hover:left-full" />
      
      {/* Background Pattern */}
      <div 
        className="absolute inset-0 bg-center mask-[linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-5 group-hover:opacity-10 transition-opacity"
        style={{ backgroundImage: bgUrl }}
      />

      <div className="relative z-10 flex flex-col justify-between h-full">
        {/* Top Section: Icon */}
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 ${theme.iconBg} ${theme.iconText}`}>
          {icon}
        </div>

        {/* Bottom Section: Content */}
        <div className="mt-4">
          <p className="text-sm font-semibold text-slate-500 mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-slate-800 tracking-tight">{value}</h3>
          {subtitle && <p className="text-xs text-slate-400 mt-1">{subtitle}</p>}
          
          {trend && (
            <div className="flex items-center gap-2 mt-2">
              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${
                trend.isPositive ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
              }`}>
                {trend.isPositive ? (
                  <ArrowUp size={12} strokeWidth={3} />
                ) : (
                  <ArrowDown size={12} strokeWidth={3} />
                )}
                <span>{trend.value}%</span>
              </span>
              <span className="text-xs text-slate-400">vs last month</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}