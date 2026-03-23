"use client";

import React from "react";
import { BarChart3, ShoppingBag, Users } from "lucide-react";
import { motion } from "framer-motion";

interface Tab {
  id: string;
  name: string;
  icon: React.ElementType;
}

const tabs: Tab[] = [
  { id: "sales", name: "Sales Report", icon: BarChart3 },
  { id: "orders", name: "Orders Report", icon: ShoppingBag },
  { id: "customers", name: "Customers Report", icon: Users },
];

interface ReportTabsProps {
  activeTab: string;
  onTabChange: (tabId: string) => void;
}

export default function ReportTabs({ activeTab, onTabChange }: ReportTabsProps) {
  return (
    <div className="w-full overflow-x-auto no-scrollbar pb-1 pt-1">
      <div className="inline-flex p-1.5 bg-slate-50/80 dark:bg-slate-900/50 border border-slate-200/60 dark:border-slate-800 backdrop-blur-xl rounded-2xl shadow-sm">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`
                relative px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-blue-500 whitespace-nowrap flex items-center gap-2.5 group select-none min-w-35 justify-center
                ${isActive
                  ? "text-white shadow-md shadow-blue-500/25"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-white/60 dark:hover:bg-slate-800/60"}
              `}
              aria-current={isActive ? "page" : undefined}
            >
              {isActive && (
                <motion.div
                  layoutId="activeReportTab"
                  className="absolute inset-0 bg-linear-to-r from-blue-600 to-indigo-600 rounded-xl"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              
              <Icon className={`w-4.5 h-4.5 relative z-10 transition-colors duration-300 ${isActive ? "text-white" : "text-slate-400 group-hover:text-blue-500"}`} />
              <span className="relative z-10">{tab.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
