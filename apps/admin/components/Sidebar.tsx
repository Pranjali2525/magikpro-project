"use client";

import { useAuth } from "../app/contexts/AuthContext";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Building2,
  Package,
  Tags,
  ShoppingCart,
  Newspaper,
  Users,
  UserCircle,
  BookAIcon,
  Menu,
  ChevronLeft,
  LogOut,
  BarChart3,
  FileText
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const menu = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Brands", href: "/brands", icon: Building2 },
  { name: "Banners", href: "/banners", icon: BookAIcon },
  { name: "Stories", href: "/trusted-stories", icon: BookAIcon },
  { name: "Products", href: "/products", icon: Package },
  { name: "Categories", href: "/categories", icon: Tags },
  { name: "Orders", href: "/orders", icon: ShoppingCart },
  { name: "Blogs", href: "/blogs", icon: Newspaper },
  { name: "Leads", href: "/leads", icon: Users },
  { name: "Users", href: "/users", icon: UserCircle },
  { name: "Promotions", href: "/promotions", icon: Newspaper },
  {
  name: "Invoices",
  href: "/invoices",
  icon: FileText
},
  {
    name: "Inventory",
    href: "/inventory",
    icon: Package
  },
  { name: "Reports", href: "/reports", icon: BarChart3 }

];

interface SidebarItemProps {
  item: {
    name: string;
    href: string;
    icon: LucideIcon;
  };
  isActive: boolean;
  isCollapsed: boolean;
  onClick: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
}

function SidebarItem({ item, isActive, isCollapsed, onClick }: SidebarItemProps) {
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      onClick={(e) => onClick(e, item.href)}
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

      <div className={`relative z-10 flex items-center gap-3.5 px-4 py-3 ${isCollapsed ? 'justify-center w-full px-0' : ''}`}>
        <Icon
          className={`w-5 h-5 shrink-0 transition-all ${isActive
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
              className={`text-sm font-medium whitespace-nowrap overflow-hidden ${isActive
                ? "text-white font-semibold"
                : "text-slate-600 group-hover:text-slate-900"
                }`}
            >
              {item.name}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </Link>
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
  const pathname = usePathname();
  const router = useRouter();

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

  return (
    <motion.aside
      initial={false}
      animate={{ width: isCollapsed ? 80 : 256 }}
      transition={{ duration: 0.4, type: "spring", stiffness: 90, damping: 20 }}
      className="fixed left-0 top-0 h-screen bg-white border-r border-slate-200 shadow-xl z-50 overflow-hidden flex flex-col"
    >
      {/* ================= HEADER ================= */}
      <div className={`flex items-center h-18 shrink-0 transition-all duration-300 ${isCollapsed ? 'justify-center px-0' : 'justify-between px-5'}`}>
        <AnimatePresence>
          {!isCollapsed && (
            <motion.h1
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "auto" }}
              exit={{ opacity: 0, width: 0 }}
              className="text-lg font-bold text-slate-800 tracking-tight whitespace-nowrap overflow-hidden"
            >
              Admin<span className="text-blue-600">Panel</span>
            </motion.h1>
          )}
        </AnimatePresence>

        <button
          onClick={onToggleCollapse}
          className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 transition"
        >
          {isCollapsed ? (
            <Menu className="w-5 h-5" />
          ) : (
            <ChevronLeft className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* ================= NAVIGATION ================= */}
      <nav className="flex-1 px-3 py-4 space-y-1.5 overflow-y-auto overflow-x-hidden">
        {menu.map((item) => (
          <SidebarItem
            key={item.href}
            item={item}
            isActive={pathname === item.href}
            isCollapsed={isCollapsed}
            onClick={handleNavigation}
          />
        ))}
      </nav>

      {/* ================= FOOTER ================= */}
      <div className="px-3 pb-4">
        <button
          onClick={handleLogout}
          className={`flex items-center gap-3 w-full p-3 rounded-2xl hover:bg-slate-50 transition group min-h-12 ${isCollapsed ? 'justify-center' : ''}`}
        >
          <LogOut className="w-5 h-5 text-slate-400 group-hover:text-red-500 shrink-0" />

          <AnimatePresence>
            {!isCollapsed && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "auto" }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.2 }}
                className="text-sm font-medium text-slate-600 group-hover:text-red-600 whitespace-nowrap overflow-hidden"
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