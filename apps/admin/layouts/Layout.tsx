"use client";

import React, { useState } from "react";
import Sidebar from "./../components/Sidebar";
import Navbar from "./../components/Navbar";

const SIDEBAR_STATE_KEY = "admin-sidebar-collapsed";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(() => {
    if (typeof window === "undefined") {
      return false;
    }
    return localStorage.getItem(SIDEBAR_STATE_KEY) === "true";
  });

  const [isSidebarHovered, setIsSidebarHovered] = useState(false);

  const handleToggleSidebar = () => {
    setIsSidebarCollapsed((prev) => {
      const nextState = !prev;
      localStorage.setItem(SIDEBAR_STATE_KEY, String(nextState));
      return nextState;
    });
    setIsSidebarHovered(false);
  };

  const isEffectivelyCollapsed = isSidebarCollapsed && !isSidebarHovered;

  return (
    <div className="flex min-h-screen">
      <Sidebar 
        isCollapsed={isSidebarCollapsed} 
        onToggleCollapse={handleToggleSidebar} 
        onHover={setIsSidebarHovered}
      />
      <div className={`relative z-10 flex-1 flex flex-col transition-all duration-300 ease-in-out ${isEffectivelyCollapsed ? "ml-20" : "ml-64 shadow-[-10px_0_20px_-15px_rgba(0,0,0,0.1)]"}`}>
        <Navbar isSidebarCollapsed={isEffectivelyCollapsed} />
      <main className="flex-1 p-6 bg-gray-50 pt-20">{children}</main>
      </div>
    </div>
  );
}