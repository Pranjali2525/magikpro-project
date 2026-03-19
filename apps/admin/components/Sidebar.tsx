"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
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
    BarChart3
} from "lucide-react";

const menu = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "Brands", href: "/brands", icon: Building2 },
    { name: "Banners", href: "/banners", icon: BookAIcon },
    { name: "Products", href: "/products", icon: Package },
    { name: "Categories", href: "/categories", icon: Tags },
    { name: "Orders", href: "/orders", icon: ShoppingCart },
    { name: "Blogs", href: "/blogs", icon: Newspaper },
    { name: "Leads", href: "/leads", icon: Users },
    { name: "Users", href: "/users", icon: UserCircle },
    { name: "Promotions", href: "/promotions", icon: Newspaper },
    { name: "Reports", href: "/reports", icon: BarChart3 }
];

interface SidebarProps {
    isCollapsed: boolean;
    onToggleCollapse: () => void;
}

export default function Sidebar({ isCollapsed, onToggleCollapse }: SidebarProps) {
    const pathname = usePathname();

    return (
        <aside
            className={`bg-white fixed left-0 top-0 h-screen shadow-[0_0_20px_rgba(0,0,0,0.05)] z-40 transition-[width] duration-500 ease-in-out ${
                isCollapsed ? "w-16" : "w-64"
            }`}
        >
            <div className={`border-b border-gray-100 ${isCollapsed ? "px-2 py-3" : "pl-3 pr-2 py-3"}`}>
                <div
                    className={`relative flex items-center ${
                        isCollapsed ? "justify-center" : "justify-start gap-4"
                    }`}
                >
                    <button
                        onClick={onToggleCollapse}
                        className="inline-flex p-1.5 text-gray-600 bg-white hover:bg-blue-50 hover:text-blue-600 rounded-lg border border-transparent hover:border-blue-100 shadow-sm hover:shadow-md transition-all duration-300 ease-out cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-200 active:scale-95"
                        aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
                        title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
                    >
                        <Menu className={`w-5 h-5 transition-transform duration-300 ${isCollapsed ? "rotate-0" : "rotate-180"}`} />
                    </button>
                    <h1
                        className={`text-xl font-semibold text-gray-800 whitespace-nowrap overflow-hidden transition-all duration-500 ease-in-out ${
                            isCollapsed
                                ? "absolute left-1/2 max-w-0 -translate-x-2 opacity-0"
                                : "absolute left-1/2 max-w-45 -translate-x-1/2 text-center opacity-100"
                        }`}
                    >
                        Admin<span className="text-blue-600">Panel</span>
                    </h1>
                </div>
                {/* <p className="text-xs text-gray-400 mt-1">Management Dashboard</p> */}
            </div>
            <nav className="flex flex-col gap-1 p-2 overflow-y-auto h-[calc(100vh-120px)]">
                {menu.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;
                    
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            title={isCollapsed ? item.name : undefined}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                                isActive 
                                    ? "bg-linear-to-r from-blue-50 to-indigo-50 text-blue-700" 
                                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                            } ${isCollapsed ? "justify-center" : ""}`}
                        >
                            <Icon className={`w-5 h-5 shrink-0 ${isActive ? "text-blue-600" : "text-gray-400 group-hover:text-gray-600"}`} />
                            {!isCollapsed && (
                                <span className={`text-sm font-medium ${isActive ? "font-semibold" : ""}`}>{item.name}</span>
                            )}
                            {isActive && !isCollapsed && (
                                <span className="ml-auto w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                            )}
                        </Link>
                    );
                })}
            </nav>
        </aside>
    );
}