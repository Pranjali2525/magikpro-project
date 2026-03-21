"use client";

import { useAuth } from "../../admin/app/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { 
  User, 
  LogOut, 
  ChevronDown
} from "lucide-react";
import NotificationBell from "@/components/notifications/NotificationBell";
import { motion, AnimatePresence } from "framer-motion";

interface NavbarProps {
  isSidebarCollapsed: boolean;
}

export default function Navbar({ isSidebarCollapsed }: NavbarProps) {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const handleLogout = async () => {
    await logout();
  };

  return (
    <motion.nav
      initial={false}
      animate={{ marginLeft: isSidebarCollapsed ? 80 : 256 }}
      transition={{ duration: 0.4, type: "spring", stiffness: 90, damping: 20 }}
      className={`bg-white fixed top-0 left-0 right-0 z-40 border-b border-gray-100 ${
        isSidebarCollapsed ? "ml-20" : "ml-64"
      }`}
    >
      <div className="px-6 py-3 flex items-center justify-end gap-4">
        <div className="flex items-center gap-4">

        <NotificationBell />

        {/* User Menu */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-3 focus:outline-none group cursor-pointer"
          >
            {/* Avatar with Gradient */}
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-semibold text-sm shadow-lg shadow-blue-200">
                {user?.name ? getInitials(user.name) : "AD"}
              </div>
              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full ring-2 ring-white"></div>
            </div>
            
            {/* User Info - Hidden on mobile */}
            <div className="hidden lg:block text-left">
              <p className="text-sm font-semibold text-gray-700 group-hover:text-gray-900">
                {user?.name || "Admin User"}
              </p>
              <p className="text-xs text-gray-400">{user?.email || "admin@magikpro.com"}</p>
            </div>

            {/* Chevron Icon */}
            <ChevronDown 
              className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${
                isDropdownOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Dropdown Menu */}
          <AnimatePresence>
            {isDropdownOpen && (
            <motion.div 
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute right-0 mt-3 w-64 bg-white rounded-xl shadow-xl shadow-slate-200/50 border border-slate-100 py-2 z-50 origin-top-right"
            >
              {/* User Info Card */}
              <div className="px-4 py-3 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-semibold text-sm">
                    {user?.name ? getInitials(user.name) : "AD"}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-700">{user?.name}</p>
                    <p className="text-xs text-gray-400">{user?.email}</p>
                  </div>
                </div>
                <div className="mt-3">
                  <span className="inline-flex items-center px-2 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-md">
                    {user?.role || "Administrator"}
                  </span>
                </div>
              </div>
              
              {/* Menu Items */}
              <div className="py-1">
                <button
                  onClick={() => {
                    setIsDropdownOpen(false);
                    router.push("/profile");
                  }}
                  className="w-full px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3 transition-colors group"
                >
                  <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center group-hover:bg-gray-200 transition-colors">
                    <User className="w-4 h-4 text-gray-600" />
                  </div>
                  <span className="flex-1 text-left">Profile Settings</span>
                  {/* <span className="text-xs text-gray-400">⌘P</span> */}
                </button>

                {/* <button
                  onClick={() => {
                    setIsDropdownOpen(false);
                    router.push("/settings");
                  }}
                  className="w-full px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3 transition-colors group"
                >
                  <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center group-hover:bg-gray-200 transition-colors">
                    <Settings className="w-4 h-4 text-gray-600" />
                  </div>
                  <span className="flex-1 text-left">Settings</span>
                  <span className="text-xs text-gray-400">⌘S</span>
                </button> */}
              </div>

              {/* Divider */}
              <div className="border-t border-gray-100 my-1"></div>

              {/* Logout Button */}
              <button
                onClick={handleLogout}
                className="w-full px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 flex items-center gap-3 transition-colors group"
              >
                <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center group-hover:bg-red-100 transition-colors">
                  <LogOut className="w-4 h-4 text-red-600" />
                </div>
                <span className="flex-1 text-left font-medium">Logout</span>
                {/* <span className="text-xs text-red-400">⌘Q</span> */}
              </button>
            </motion.div>
          )}
          </AnimatePresence>
        </div>
        </div>
      </div>
    </motion.nav>
  );
}