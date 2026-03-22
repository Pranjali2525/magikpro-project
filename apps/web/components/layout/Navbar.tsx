"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useCartContext } from "../../lib/context/CartContext";
import { useWishlistContext } from "../../lib/context/WishlistContext";
import { usePathname } from "next/navigation";
import {
  ShoppingCart,
  User,
  Search,
  Menu,
  X,
  Heart,
  Home,
  Package,
  Info,
  Phone,
  ChevronDown,
  LogOut,
  BookOpen,
  MapPin,
  UserCircle,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../../lib/context/AuthContext";

interface NavbarProps {
  brand: string;
  theme: {
    primary: string;
    navbar: {
      text: string;
      hover: string;
      border: string;
    };
  };
  displayName: string;
}

export default function Navbar({ brand, theme, displayName }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const pathname = usePathname();
  const profileRef = useRef<HTMLDivElement>(null);

  const { user, isAuthenticated, logout } = useAuth();
  const { itemCount } = useCartContext();
  const { itemCount: wishlistCount } = useWishlistContext();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const header = document.getElementById("global-header");
    if (!header) return;

    const updateHeaderHeight = () => {
      document.documentElement.style.setProperty(
        "--global-header-height",
        `${header.offsetHeight}px`
      );
    };

    updateHeaderHeight();

    const observer = new ResizeObserver(updateHeaderHeight);
    observer.observe(header);
    window.addEventListener("resize", updateHeaderHeight);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateHeaderHeight);
    };
  }, [brand]);

  // Close profile dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
    setIsProfileOpen(false);
  }, [pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Navigation items with icons for mobile
  const navItems = [
    { name: "Home", href: "/", icon: Home },
    { name: "Products", href: "/products", icon: Package },
    { name: "Blogs", href: "/blogs", icon: BookOpen },
    { name: "About Us", href: "/about", icon: Info },
    { name: "Contact Us", href: "/contact", icon: Phone },
  ];

  // Profile menu items
  const profileMenuItems = [
    { name: "My Profile", href: "/profile", icon: UserCircle },
    { name: "My Orders", href: "/orders", icon: Package },
    { name: "Addresses", href: "/addresses", icon: MapPin },
  ];

  const isMagikPro = brand === "magikpro";
  const primaryColor = theme.primary;
  const navbarClasses = theme.navbar;
  const formatCount = (count: number) => (count > 99 ? "99+" : String(count));

  return (
    <>
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white shadow-[0_10px_26px_-20px_rgba(15,23,42,0.45)]"
            : "bg-white"
        } border-b border-gray-200`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 md:h-16">
            {/* Logo - Left */}
            <Link
              href="/"
              className="flex items-center space-x-2 shrink-0 cursor-pointer px-1 py-1"
            >
              {isMagikPro ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://nutrinativefoods.com/cdn/shop/collections/1.png?v=1745782262"
                    className="h-10 rounded-3xl"
                    alt="MagikPro Logo"
                  />

                  <span className="text-xl font-bold text-gray-900">
                    MagikPro
                  </span>
                </>
              ) : (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://nutrinativefoods.com/cdn/shop/files/PNG_-_White.png?v=1745487087&width=600"
                    className="h-10"
                    alt="NutriNative Logo"
                  />

                  <span className="text-xl font-bold text-gray-900">
                    NutriNative
                  </span>
                </>
              )}
            </Link>

            {/* Desktop Navigation - Hidden on mobile */}
            <div className="hidden md:flex items-center justify-center flex-1">
              <div className="flex items-center space-x-6">
                {navItems.map((item) => {
                  const isActive = pathname === item.href;

                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={`relative text-sm font-medium transition-all duration-200 cursor-pointer py-1 after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-full after:origin-left after:bg-current after:transition-transform ${
                        isActive
                          ? "after:scale-x-100"
                          : `${navbarClasses.text} ${navbarClasses.hover} after:scale-x-0 hover:after:scale-x-100`
                      }`}
                      style={isActive ? { color: primaryColor } : undefined}
                    >
                      {item.name}
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Desktop Right Icons - Hidden on mobile */}
            <div className="hidden md:flex items-center space-x-1">
              {/* Search */}
              {/* <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className={`p-2.5 ${navbarClasses.text} ${navbarClasses.hover} rounded-full transition-colors`}
              >
                <Search size={20} />
              </button> */}

              {/* Wishlist */}
              <Link
                href="/wishlist"
                aria-label="Wishlist"
                className={`p-2.5 ${navbarClasses.text} ${navbarClasses.hover} rounded-full transition-colors relative`}
              >
                <Heart size={20} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-semibold rounded-full min-w-4 h-4 px-1 flex items-center justify-center">
                    {formatCount(wishlistCount)}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <Link
                href="/cart"
                aria-label="Cart"
                className={`p-2.5 ${navbarClasses.text} ${navbarClasses.hover} rounded-full transition-colors relative`}
              >
                <ShoppingCart size={20} />
                {itemCount > 0 && (
                  <span
                    className="absolute -top-1 -right-1 text-white text-[10px] font-semibold rounded-full min-w-4 h-4 px-1 flex items-center justify-center"
                    style={{ backgroundColor: primaryColor }}
                  >
                    {formatCount(itemCount)}
                  </span>
                )}
              </Link>

              {/* Profile Dropdown - NOW USING REAL AUTH STATE */}
              <div className="relative ml-2" ref={profileRef}>
                {isAuthenticated ? (
                  <>
                    <button
                      onClick={() => setIsProfileOpen(!isProfileOpen)}
                      className={`flex items-center space-x-2 p-2 rounded-lg transition-colors ${
                        isProfileOpen ? "bg-gray-100" : navbarClasses.hover
                      }`}
                    >
                      <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
                        <User size={18} className="text-gray-600" />
                      </div>
                      <ChevronDown
                        size={16}
                        className={`transition-transform ${isProfileOpen ? "rotate-180" : ""}`}
                      />
                    </button>

                    <AnimatePresence>
                      {isProfileOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.2 }}
                          className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden z-50"
                        >
                          {/* User Info - REAL DATA */}
                          <div className="p-4 border-b border-gray-100">
                            <p className="font-semibold text-gray-900">
                              {user?.name}
                            </p>
                            <p className="text-sm text-gray-500 truncate">
                              {user?.email}
                            </p>
                            <p className="text-xs text-gray-400 mt-1">
                              Brand: {brand}
                            </p>
                          </div>

                          {/* Menu Items */}
                          <div className="py-2">
                            {profileMenuItems.map((item) => (
                              <Link
                                key={item.name}
                                href={item.href}
                                className="flex items-center space-x-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                onClick={() => setIsProfileOpen(false)}
                              >
                                <item.icon
                                  size={18}
                                  className="text-gray-400"
                                />
                                <span>{item.name}</span>
                              </Link>
                            ))}
                          </div>

                          {/* Logout - REAL LOGOUT FUNCTION */}
                          <div className="border-t border-gray-100 py-2">
                            <button
                              onClick={() => {
                                setIsProfileOpen(false);
                                logout(); // Calls brand-specific logout
                              }}
                              className="flex items-center space-x-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 w-full transition-colors"
                            >
                              <LogOut size={18} />
                              <span>Logout from {displayName}</span>
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </>
                ) : (
                  <div className="flex items-center space-x-2">
                    <Link
                      href="/login"
                      className={`text-sm font-medium ${navbarClasses.text} hover:text-gray-900 px-2 py-1`}
                    >
                      Sign In
                    </Link>
                    <Link
                      href="/signup"
                      className="text-sm font-semibold px-2 py-1 transition-colors"
                      style={{ color: primaryColor }}
                    >
                      Sign Up
                    </Link>
                  </div>
                )}
              </div>
            </div>

            {/* Mobile Right Icons */}
            <div className="flex md:hidden items-center space-x-2">
              {/* Mobile Cart Icon */}
              <Link
                href="/cart"
                className={`p-2 ${navbarClasses.text} relative`}
                aria-label="Cart"
              >
                <ShoppingCart size={22} />
                {itemCount > 0 && (
                  <span
                    className="absolute -top-1 -right-1 text-white text-[10px] font-semibold rounded-full min-w-4 h-4 px-1 flex items-center justify-center"
                    style={{ backgroundColor: primaryColor }}
                  >
                    {formatCount(itemCount)}
                  </span>
                )}
              </Link>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className={`p-2 rounded-lg transition-colors ${
                  isOpen ? "bg-gray-100" : ""
                }`}
                aria-label="Toggle menu"
              >
                {isOpen ? (
                  <X className="text-black" size={24} />
                ) : (
                  <Menu className="text-black" size={24} />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Search Bar (optional) */}
        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="hidden md:block border-t border-gray-200 bg-white p-4"
            >
              <div className="max-w-3xl mx-auto">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search products..."
                    className="w-full px-4 py-3 pl-12 pr-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2"
                    autoFocus
                  />
                  <Search
                    className="absolute left-4 top-3.5 text-gray-400"
                    size={20}
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Navigation Overlay */}
        <AnimatePresence>
          {isOpen && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 bg-black/55 backdrop-blur-[2px] md:hidden z-40"
                onClick={() => setIsOpen(false)}
              />

              {/* Slide-in Menu */}
              <motion.div
  initial={{ x: "100%" }}
  animate={{ x: 0 }}
  exit={{ x: "100%" }}
  transition={{ type: "tween", duration: 0.3 }}
  className="fixed right-0 top-0 h-screen w-[85%] max-w-sm bg-white z-50 md:hidden shadow-xl overflow-hidden"
>
                <div className="flex flex-col h-full">
                  {/* Mobile Menu Header */}
                  <div className="p-5 border-b border-gray-200">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div
                          className="w-10 h-10 rounded-lg flex items-center justify-center"
                          style={{ backgroundColor: primaryColor }}
                        >
                          <span className="text-white font-bold text-xl">
                            {isMagikPro ? "M" : "N"}
                          </span>
                        </div>
                        <span className="text-xl font-bold text-gray-900">
                          {displayName}
                        </span>
                      </div>
                      <button
                        onClick={() => setIsOpen(false)}
                        className="p-2 hover:bg-gray-100 rounded-full"
                      >
                        <X size={24} />
                      </button>
                    </div>
                  </div>

                  {/* Mobile Navigation Items */}
                  <div className="flex-1 overflow-y-auto py-4">
                    <div className="px-4 space-y-1">
                      {navItems.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.name}
                            href={item.href}
                            className={`flex items-center space-x-3 px-4 py-3.5 text-base font-medium transition-colors border-l-2 ${
                              pathname === item.href
                                ? isMagikPro
                                  ? "border-blue-600 text-blue-600"
                                  : "border-emerald-600 text-emerald-600"
                                : "border-transparent text-gray-700 hover:text-gray-900"
                            }`}
                            onClick={() => setIsOpen(false)}
                          >
                            <Icon size={20} />
                            <span>{item.name}</span>
                          </Link>
                        );
                      })}
                    </div>

                    {/* Mobile Action Icons */}
                    <div className="mt-6 px-4">
                      <div className="border-t border-gray-200 pt-4">
                        <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3 px-4">
                          Quick Actions
                        </p>
                        <div className="grid grid-cols-4 gap-2">
                          <button
                            type="button"
                            className="flex flex-col items-center p-3 rounded-lg hover:bg-gray-50"
                            onClick={() => {
                              setIsSearchOpen(true);
                              setIsOpen(false);
                            }}
                          >
                            <Search size={22} className="text-gray-600 mb-1" />
                            <span className="text-xs text-gray-600">
                              Search
                            </span>
                          </button>
                          <Link
                            href="/wishlist"
                            className="flex flex-col items-center p-3 relative text-gray-600 hover:text-gray-900"
                          >
                            <Heart size={22} className="text-gray-600 mb-1" />
                            <span className="text-xs text-gray-600">
                              Wishlist
                            </span>
                            {wishlistCount > 0 && (
                              <span className="absolute top-2 right-6 bg-red-500 text-white text-[10px] font-semibold rounded-full min-w-4 h-4 px-1 flex items-center justify-center">
                                {formatCount(wishlistCount)}
                              </span>
                            )}
                          </Link>
                          <Link
                            href="/cart"
                            className="flex flex-col items-center p-3 relative text-gray-600 hover:text-gray-900"
                          >
                            <ShoppingCart
                              size={22}
                              className="text-gray-600 mb-1"
                            />
                            <span className="text-xs text-gray-600">Cart</span>
                            {itemCount > 0 && (
                              <span
                                className="absolute top-2 right-6 text-white text-[10px] font-semibold rounded-full min-w-4 h-4 px-1 flex items-center justify-center"
                                style={{ backgroundColor: primaryColor }}
                              >
                                {formatCount(itemCount)}
                              </span>
                            )}
                          </Link>
                          <Link
                            href="/profile"
                            className="flex flex-col items-center p-3 text-gray-600 hover:text-gray-900"
                            onClick={() => setIsOpen(false)}
                          >
                            <User size={22} className="text-gray-600 mb-1" />
                            <span className="text-xs text-gray-600">
                              Profile
                            </span>
                          </Link>
                        </div>
                      </div>
                    </div>

                    {/* Mobile User Profile Section (when logged in) */}
                    {isAuthenticated && (
                      <div className="mt-4 px-4">
                        <div className="border-t border-gray-200 pt-4">
                          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2 px-4">
                            My Account
                          </p>
                          <div className="space-y-1">
                            {profileMenuItems.map((item) => (
                              <Link
                                key={item.name}
                                href={item.href}
                                className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:text-gray-900"
                                onClick={() => setIsOpen(false)}
                              >
                                <item.icon
                                  size={18}
                                  className="text-gray-400"
                                />
                                <span className="text-sm">{item.name}</span>
                              </Link>
                            ))}
                            <button
                              onClick={() => {
                                setIsOpen(false);
                                logout(); // Brand-specific logout
                              }}
                              className="flex items-center space-x-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 w-full"
                            >
                              <LogOut size={18} />
                              <span className="text-sm">
                                Logout from {displayName}
                              </span>
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Mobile Auth Buttons (when not logged in) */}
                  {!isAuthenticated && (
                    <div className="border-t border-gray-200 p-5">
                      <div className="space-y-3">
                        <Link
                          href="/login"
                          className="block w-full text-center px-4 py-3 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
                          onClick={() => setIsOpen(false)}
                        >
                          Sign In to {displayName}
                        </Link>
                        <Link
                          href="/signup"
                          className="block w-full text-center px-4 py-3 text-sm font-semibold transition-colors"
                          style={{ color: primaryColor }}
                          onClick={() => setIsOpen(false)}
                        >
                          Join {displayName}
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </nav>

      {/* Search Bar for Mobile */}
      {isSearchOpen && (
        <div className="fixed top-14 left-0 right-0 bg-white border-b border-gray-200 p-3 z-40 md:hidden">
          <div className="relative">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full px-4 py-2.5 pl-10 pr-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 text-sm"
              autoFocus
            />
            <Search className="absolute left-3 top-3 text-gray-400" size={18} />
          </div>
        </div>
      )}

      {/* Spacer */}
      <div className="h-14 md:h-16"></div>

      {/* Extra spacer when search is open on mobile */}
      {isSearchOpen && <div className="h-14 md:hidden"></div>}
    </>
  );
}
