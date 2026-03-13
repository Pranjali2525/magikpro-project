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

  const handleToggleSidebar = () => {
    setIsSidebarCollapsed((prev) => {
      const nextState = !prev;
      localStorage.setItem(SIDEBAR_STATE_KEY, String(nextState));
      return nextState;
    });
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar isCollapsed={isSidebarCollapsed} onToggleCollapse={handleToggleSidebar} />
      <div className={`flex-1 flex flex-col transition-[margin] duration-500 ease-in-out ${isSidebarCollapsed ? "ml-16" : "ml-64"}`}>
        <Navbar isSidebarCollapsed={isSidebarCollapsed} />
      <main className="flex-1 p-6 bg-gray-50 pt-20">{children}</main>
      </div>
    </div>
  );
}