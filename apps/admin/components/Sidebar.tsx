"use client";


import Link from "next/link";
import { usePathname } from "next/navigation";


const menu = [
    { name: "Dashboard", href: "/" },
    { name: "Brands", href: "/brands" },
    { name: "Products", href: "/products" },
    { name: "Categories", href: "/categories" },
    { name: "Orders", href: "/orders" },
    { name: "Blogs", href: "/blogs" },
    { name: "Leads", href: "/leads" },
    { name: "Users", href: "/users" }
];


export default function Sidebar() {
    const pathname = usePathname();


    return (
        <aside className="w-64 bg-white border-r">
            <div className="p-4 font-bold text-xl">Admin Panel</div>
            <nav className="flex flex-col gap-1 p-2">
                {menu.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={`p-2 rounded ${pathname === item.href ? "bg-gray-200" : ""}`}
                    >
                        {item.name}
                    </Link>
                ))}
            </nav>
        </aside>
    );
}