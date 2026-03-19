"use client";

import React from "react";
import { BarChart3, ShoppingBag, Users } from "lucide-react";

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
    <div className="border-b border-gray-200">
      <nav className="-mb-px flex space-x-8" aria-label="Tabs">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`
                group inline-flex items-center py-4 px-1 border-b-2 font-medium text-sm
                ${isActive
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"}
              `}
              aria-current={isActive ? "page" : undefined}
            >
              <Icon
                className={`
                  -ml-0.5 mr-2 h-5 w-5
                  ${isActive ? "text-blue-500" : "text-gray-400 group-hover:text-gray-500"}
                `}
                aria-hidden="true"
              />
              <span>{tab.name}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
