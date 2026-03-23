"use client";

import { useAuth } from "../app/contexts/AuthContext";
import { useAdminNotifications } from "./notifications/useAdminNotifications";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Newspaper,
  Users,
  Menu,
  ChevronLeft,
  LogOut,
  Rocket,
  Search,
  ChevronDown,
  BarChart3,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface SidebarSubItem {
  name: string;
  href: string;
  notificationId?: string;
}

interface SidebarMenuItem {
  name: string;
  href?: string;
  icon: LucideIcon;
  items?: SidebarSubItem[];
  notificationId?: string;
}

const menu: SidebarMenuItem[] = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  {
    name: "Catalog",
    icon: Package,
    items: [
      { name: "Products", href: "/products" },
      { name: "Categories", href: "/categories" },
      { name: "Brands", href: "/brands" },
      { name: "Inventory", href: "/inventory" },
    ],
  },
  {
    name: "Sales",
    icon: ShoppingCart,
    items: [
      { name: "Orders", href: "/orders", notificationId: "orders" },
      { name: "Invoices", href: "/invoices" },
      { name: "Leads", href: "/leads", notificationId: "leads" },
    ],
  },
  {
    name: "Content",
    icon: Newspaper,
    items: [
      { name: "Banners", href: "/banners" },
      { name: "Promotions", href: "/promotions" },
      { name: "Blogs", href: "/blogs" },
      { name: "Stories", href: "/trusted-stories" },
    ],
  },
  { name: "Users", href: "/users", icon: Users },
  { name: "Reports", href: "/reports", icon: BarChart3 },
];

interface SidebarItemProps {
  item: SidebarMenuItem;
  count: number;
  isCollapsed: boolean;
  pathname: string;
  onClick: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
  onToggleCollapse?: () => void;
}

function SidebarItem({ item, count, isCollapsed, pathname, onClick, onToggleCollapse }: SidebarItemProps) {
  const Icon = item.icon;
  const [isExpanded, setIsExpanded] = useState(false);
  
  const hasSubmenu = Boolean(item.items && item.items.length > 0);
  
  // Check active state
  const isChildActive = hasSubmenu 
    ? item.items?.some(sub => pathname === sub.href)
    : false;
  
  const isActive = item.href ? pathname === item.href : isChildActive;

  // Auto-expand if child is active
  useEffect(() => {
    if (isChildActive) setIsExpanded(true);
  }, [isChildActive]);

  const handleParentClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (hasSubmenu) {
      e.preventDefault();
      if (isCollapsed && onToggleCollapse) {
        onToggleCollapse();
        setTimeout(() => setIsExpanded(true), 150);
      } else {
        setIsExpanded(!isExpanded);
      }
    } else if (item.href) {
      onClick(e, item.href);
    }
  };

  return (
    <>
      <Link
        href={item.href || "#"}
        onClick={handleParentClick}
        className={`relative group rounded-2xl flex items-center min-h-12 ${isCollapsed ? 'justify-center' : 'justify-start'}`}
      >
        {/* Active Background */}
        {isActive && (
          <motion.div
            layoutId="active-pill"
            className="absolute inset-0 bg-linear-to-r from-blue-600 to-indigo-600 rounded-2xl"
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 28,
            }}
          />
        )}

        <div className={`relative z-10 flex items-center gap-3.5 px-4 py-3 ${isCollapsed ? 'justify-center w-full px-0' : 'w-full'}`}>
          <Icon
            className={`w-5 h-5 shrink-0 transition-all ${
              isActive
                ? "text-white"
                : "text-slate-400 group-hover:text-blue-600"
            }`}
            strokeWidth={isActive ? 2.5 : 2}
          />

          {/* Smooth label animation */}
          <AnimatePresence>
            {!isCollapsed && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "auto" }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.2 }}
                className={`text-sm font-medium whitespace-nowrap overflow-hidden flex-1 ${
                  isActive
                    ? "text-white font-semibold"
                    : "text-slate-600 group-hover:text-slate-900"
                }`}
              >
                {item.name}
              </motion.span>
            )}
          </AnimatePresence>

          {!isCollapsed && hasSubmenu && (
            <ChevronDown 
              className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                isActive ? "text-white/80" : "text-slate-400"
              } ${isExpanded ? 'rotate-180' : ''}`} 
            />
          )}

          {count > 0 && (
            <div className={`absolute ${isCollapsed ? 'top-1 right-1' : 'right-10'} flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white ring-2 ring-white dark:ring-slate-900`}>
              {count}
            </div>
          )}
        </div>
      </Link>

      {/* Submenu */}
      <AnimatePresence>
        {hasSubmenu && isExpanded && !isCollapsed && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="py-1 space-y-0.5">
              {item.items?.map((sub) => {
                const isSubActive = pathname === sub.href;
                return (
                  <Link
                    key={sub.href}
                    href={sub.href}
                    onClick={(e) => onClick(e, sub.href)}
                    className={`flex items-center pl-12 pr-4 py-2 text-sm transition-colors rounded-xl mx-2 ${
                      isSubActive
                        ? "text-blue-600 font-medium bg-blue-50 dark:bg-blue-900/20"
                        : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full mr-3 ${isSubActive ? 'bg-blue-600' : 'bg-slate-300 dark:bg-slate-700'}`} />
                    {sub.name}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

interface SidebarProps {
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

export default function Sidebar({
  isCollapsed,
  onToggleCollapse,
}: SidebarProps) {
  const { logout } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const pathname = usePathname();
  const router = useRouter();
  const { notifications } = useAdminNotifications();

  const handleNavigation = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    router.push(href);
  };

  const handleLogout = async () => {
    await logout();
  };

  const notificationCounts = notifications.reduce((acc, notification) => {
    if (!notification.read) {
      let key: string | undefined;
      if (notification.type === 'order') key = 'orders';
      if (notification.type === 'lead') key = 'leads';
      
      if (key) {
        acc[key] = (acc[key] || 0) + 1;
      }
    }
    return acc;
  }, {} as Record<string, number>);

  // Flatten menu for search, preserve hierarchy otherwise
  const displayMenu = searchQuery
    ? menu.reduce((acc: SidebarMenuItem[], item) => {
        // Parent match
        if (item.name.toLowerCase().includes(searchQuery.toLowerCase())) {
          acc.push(item);
        }
        // Children match
        if (item.items) {
          const matchingChildren = item.items.filter((sub) =>
            sub.name.toLowerCase().includes(searchQuery.toLowerCase())
          );
          matchingChildren.forEach((sub) => acc.push({ ...sub, icon: item.icon }));
        }
        return acc;
      }, [])
    : menu;

  return (
    <motion.aside
      initial={false}
      animate={{ width: isCollapsed ? 80 : 256 }}
      transition={{ duration: 0.4, type: "spring", stiffness: 90, damping: 20 }}
      className="fixed left-0 top-0 h-screen bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-r border-slate-200 dark:border-slate-800 shadow-2xl z-50 overflow-hidden flex flex-col"
    >
      {/* ================= HEADER ================= */}
      <div className={`flex items-center h-20 shrink-0 transition-all duration-300 ${isCollapsed ? 'justify-center px-0' : 'justify-between px-6'}`}>
        <div 
          className={`flex items-center gap-3 overflow-hidden cursor-pointer ${isCollapsed ? 'w-full h-full justify-center group' : ''}`}
          onClick={isCollapsed ? onToggleCollapse : undefined}
          title={isCollapsed ? "Expand Sidebar" : undefined}
        >
          <div className="w-10 h-10 bg-linear-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shrink-0 shadow-lg shadow-blue-600/30 group-hover:scale-105 transition-transform duration-200">
            {isCollapsed ? <Menu className="w-5 h-5 text-white" /> : <Rocket className="w-5 h-5 text-white" />}
          </div>
          <AnimatePresence>
            {!isCollapsed && (
              <motion.div
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "auto" }}
                exit={{ opacity: 0, width: 0 }}
                className="flex flex-col overflow-hidden"
              >
                <span className="text-xl font-bold text-slate-900 dark:text-white leading-none whitespace-nowrap tracking-tight">Admin<span className="text-blue-600">Panel</span></span>
                
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {!isCollapsed && (
          <button
            onClick={onToggleCollapse}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 dark:hover:text-slate-300 transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* ================= SEARCH ================= */}
      <div className={`px-4 mb-2 transition-all duration-300 ${isCollapsed ? 'flex justify-center' : ''}`}>
        {isCollapsed ? (
          <button
            onClick={onToggleCollapse}
            className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-colors mx-auto block"
            title="Search"
          >
            <Search className="w-5 h-5" />
          </button>
        ) : (
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400 dark:text-slate-200 shadow-xs"
            />
          </div>
        )}
      </div>

      {/* ================= NAVIGATION ================= */}
      <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto overflow-x-hidden scrollbar-thin scrollbar-thumb-slate-200 dark:scrollbar-thumb-slate-800 hover:scrollbar-thumb-slate-300 dark:hover:scrollbar-thumb-slate-700">
        {displayMenu.length > 0 ? (
          displayMenu.map((item) => {
            const isParent = !!item.items;
            let count = 0;

            if (isParent) {
              count = item.items!.reduce((sum, subItem) => {
                return sum + (notificationCounts[subItem.notificationId] || 0);
              }, 0);
            } else if (item.notificationId) {
              count = notificationCounts[item.notificationId] || 0;
            }

            return (
              <SidebarItem
                key={item.name}
                item={item}
                count={count}
                isCollapsed={isCollapsed}
                pathname={pathname}
                onClick={handleNavigation}
                onToggleCollapse={onToggleCollapse}
              />
            );
          })
        ) : (
          !isCollapsed && (
            <div className="px-4 py-8 text-center">
              <p className="text-sm text-slate-500 dark:text-slate-400">No modules found</p>
            </div>
          )
        )}
      </nav>

      {/* ================= FOOTER ================= */}
      <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
        <button
          onClick={handleLogout}
          className={`flex items-center gap-3 w-full p-3 rounded-xl hover:bg-white dark:hover:bg-slate-800 shadow-sm hover:shadow-md transition-all group min-h-12 border border-transparent hover:border-slate-200 dark:hover:border-slate-700 ${isCollapsed ? 'justify-center' : ''}`}
        >
          <LogOut className="w-5 h-5 text-slate-500 dark:text-slate-400 group-hover:text-red-500 transition-colors shrink-0" />

          <AnimatePresence>
            {!isCollapsed && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "auto" }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.2 }}
                className="text-sm font-medium text-slate-600 dark:text-slate-300 group-hover:text-red-600 whitespace-nowrap overflow-hidden"
              >
                Logout
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </motion.aside>
  );
}