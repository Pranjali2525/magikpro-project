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
  BookAIcon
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
    { name: "Promotions", href: "/promotions", icon: Newspaper }
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="w-64 bg-white fixed left-0 top-0 h-screen shadow-[0_0_20px_rgba(0,0,0,0.05)] z-40">
            <div className="p-5 border-b border-gray-100">
                <h1 className="text-xl font-semibold text-gray-800">Admin<span className="text-blue-600">Panel</span></h1>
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
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                                isActive 
                                    ? "bg-linear-to-r from-blue-50 to-indigo-50 text-blue-700" 
                                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                            }`}
                        >
                            <Icon className={`w-5 h-5 ${isActive ? "text-blue-600" : "text-gray-400 group-hover:text-gray-600"}`} />
                            <span className={`text-sm font-medium ${isActive ? "font-semibold" : ""}`}>{item.name}</span>
                            {isActive && (
                                <span className="ml-auto w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                            )}
                        </Link>
                    );
                })}
            </nav>
        </aside>
    );
}