"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingCart, User, Search, Menu, X, Heart } from "lucide-react";

interface NavbarProps {
  brand: string;
  theme: any;
  displayName: string;
}

export default function Navbar({ brand, theme, displayName }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Navigation items based on brand
  const navItems = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: "About Us", href: "/about" },
    { name: "Contact Us", href: "/contact" },
  ];

  const isMagikPro = brand === "magikpro";

  // Get colors from theme
  const primaryColor = theme.primary;
  const secondaryColor = theme.secondary;

  const navbarClasses = theme.navbar;

  const activeClass = navbarClasses.active;
  const hoverClass = navbarClasses.hover;
  const iconHoverClass = isMagikPro
    ? "hover:bg-blue-50"
    : "hover:bg-emerald-50";

  return (
    <>
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled ? "bg-white/95 backdrop-blur-md shadow-sm" : navbarClasses.bg
        } border-b ${navbarClasses.border}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo - Left with theme colors */}
            <Link href="/" className="flex items-center space-x-2 shrink-0">
              {isMagikPro ? (
                <>
                  <img
                    src="https://nutrinativefoods.com/cdn/shop/collections/1.png?v=1745782262"
                    className="h-10 rounded-3xl"
                  />

                  <span className="text-xl font-bold text-gray-900">
                    MagikPro
                  </span>
                </>
              ) : (
                <>
                  <img
                    src="https://nutrinativefoods.com/cdn/shop/files/PNG_-_White.png?v=1745487087&width=600"
                    className="h-10"
                  />

                  <span className="text-xl font-bold text-gray-900">
                    NutriNative
                  </span>
                </>
              )}
            </Link>

            {/* Desktop Navigation - Center with proper spacing */}
            <div className="hidden md:flex items-center justify-center flex-1">
              <div className="flex items-center space-x-1 lg:space-x-2">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`text-sm font-medium transition-colors duration-200 px-4 py-2 rounded-md ${
                      pathname === item.href
                        ? activeClass
                        : `${navbarClasses.text} ${hoverClass}`
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Right Icons with proper spacing */}
            <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
              {/* Search */}
              <button
                className={`p-2.5 ${navbarClasses.text} ${iconHoverClass} rounded-full transition-colors`}
              >
                <Search size={20} />
              </button>

              {/* Wishlist */}
              <button
                className={`p-2.5 ${navbarClasses.text} ${iconHoverClass} rounded-full transition-colors relative`}
              >
                <Heart size={20} />
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                  0
                </span>
              </button>

              {/* Cart */}
              <button
                className={`p-2.5 ${navbarClasses.text} ${iconHoverClass} rounded-full transition-colors relative`}
              >
                <ShoppingCart size={20} />
                <span
                  className="absolute -top-1 -right-1 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center"
                  style={{ backgroundColor: primaryColor }}
                >
                  {cartCount}
                </span>
              </button>

              {/* Profile */}
              <button
                className={`p-2.5 ${navbarClasses.text} ${iconHoverClass} rounded-full transition-colors`}
              >
                <User size={20} />
              </button>

              {/* Divider */}
              <div className="h-6 w-px bg-gray-300 mx-2"></div>

              {/* Auth Buttons */}
              <Link
                href="/signin"
                className={`text-sm font-medium ${navbarClasses.text} hover:text-gray-900 px-4 py-2 rounded-md hover:bg-gray-50`}
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                className="text-sm font-medium px-5 py-2 rounded-full text-white transition-colors shadow-sm ml-1"
                style={{ backgroundColor: primaryColor }}
                onMouseEnter={(e) => {
                  // Darken color on hover
                  e.currentTarget.style.backgroundColor = isMagikPro
                    ? "#2563EB"
                    : "#059669";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = primaryColor;
                }}
              >
                Sign Up
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2.5 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {isOpen ? (
                <X className="text-black" size={24} />
              ) : (
                <Menu className="text-black" size={24} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-4 py-3 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-3 rounded-lg text-base font-medium ${
                    pathname === item.href
                      ? activeClass
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                  style={pathname === item.href ? { color: primaryColor } : {}}
                >
                  {item.name}
                </Link>
              ))}

              <div className="border-t border-gray-200 my-3 pt-3">
                {/* Mobile Action Icons */}
                <div className="flex items-center justify-around py-3">
                  <button className="p-2.5 text-gray-600 hover:bg-gray-100 rounded-full">
                    <Search size={20} />
                  </button>
                  <button className="p-2.5 text-gray-600 hover:bg-gray-100 rounded-full relative">
                    <Heart size={20} />
                    <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                      0
                    </span>
                  </button>
                  <button className="p-2.5 text-gray-600 hover:bg-gray-100 rounded-full relative">
                    <ShoppingCart size={20} />
                    <span
                      className="absolute top-0 right-0 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center"
                      style={{ backgroundColor: primaryColor }}
                    >
                      0
                    </span>
                  </button>
                  <button className="p-2.5 text-gray-600 hover:bg-gray-100 rounded-full">
                    <User size={20} />
                  </button>
                </div>

                {/* Mobile Auth Buttons */}
                <div className="flex gap-3 pt-2">
                  <Link
                    href="/signin"
                    className="flex-1 text-center px-4 py-3 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
                    onClick={() => setIsOpen(false)}
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/signup"
                    className="flex-1 text-center px-4 py-3 rounded-lg text-sm font-medium text-white"
                    style={{ backgroundColor: primaryColor }}
                    onClick={() => setIsOpen(false)}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = isMagikPro
                        ? "#2563EB"
                        : "#059669";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = primaryColor;
                    }}
                  >
                    Sign Up
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>
      {/* Spacer div to prevent content from hiding under fixed navbar */}
      <div className="h-16 md:h-20"></div>
    </>
  );
}
