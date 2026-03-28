"use client";

import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  CreditCard,
  Shield,
  Truck,
  RefreshCw,
  Heart,
  ChevronRight,
} from "lucide-react";

interface FooterProps {
  brand: string;
  theme: {
    primary: string;
    secondary?: string;
  };
  displayName: string;
}

export default function Footer({ brand, theme, displayName }: FooterProps) {
  const isMagikPro = brand === "magikpro";
  const primaryColor = theme.primary;
  const secondaryColor = theme.secondary || theme.primary;
  const currentYear = new Date().getFullYear();

  // Brand-specific contact info
  const contactInfo = {
    email: isMagikPro ? "support@magikpro.com" : "info@nutrinative.com",
    phone: isMagikPro ? "+91 98765 43210" : "+91 98765 43211",
    address: isMagikPro
      ? "123 Tech Park, Andheri East, Mumbai - 400001"
      : "456 Wellness Street, Indiranagar, Bangalore - 560001",
    hours: "Monday - Saturday: 10:00 AM - 7:00 PM",
  };

  // Brand-specific social links
  const socialLinks = {
    facebook: isMagikPro ? "https://facebook.com/magikpro" : "https://facebook.com/nutrinative",
    twitter: isMagikPro ? "https://twitter.com/magikpro" : "https://twitter.com/nutrinative",
    instagram: isMagikPro ? "https://instagram.com/magikpro" : "https://instagram.com/nutrinative",
    youtube: isMagikPro ? "https://youtube.com/magikpro" : "https://youtube.com/nutrinative",
  };

  return (
    <footer className="relative mt-auto overflow-hidden">
      {/* ✅ Gradient Background from Left to Right */}
      <div 
        className="absolute inset-0"
        style={{
          background: `linear-gradient(90deg, 
            ${primaryColor}08 0%, 
            ${secondaryColor}08 25%,
            ${primaryColor}05 50%,
            ${secondaryColor}05 75%,
            ${primaryColor}08 100%
          )`,
        }}
      />
      
      {/* Decorative Blur Elements */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute -left-20 top-0 h-56 w-56 rounded-full blur-3xl"
          style={{ backgroundColor: `${primaryColor}1A` }}
        />
        <div
          className="absolute -right-24 bottom-0 h-64 w-64 rounded-full blur-3xl"
          style={{ backgroundColor: `${secondaryColor}14` }}
        />
      </div>
      
      {/* Main Footer */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: primaryColor }}
              >
                <span className="text-white font-bold text-xl">
                  {isMagikPro ? "M" : "N"}
                </span>
              </div>
              <span className="text-xl font-bold text-gray-900">{displayName}</span>
            </div>

            <p className="text-gray-600 text-sm leading-relaxed">
              {isMagikPro
                ? "Your trusted partner for innovative tech solutions and premium products."
                : "Bringing you the best in natural nutrition and wellness products."}
            </p>

            {/* Social Links */}
            <div className="flex space-x-3 pt-2">
              <a
                href={socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors group border border-gray-100"
              >
                <Facebook size={18} className="text-gray-600 group-hover:text-gray-900" />
              </a>
              <a
                href={socialLinks.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors group border border-gray-100"
              >
                <Twitter size={18} className="text-gray-600 group-hover:text-gray-900" />
              </a>
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors group border border-gray-100"
              >
                <Instagram size={18} className="text-gray-600 group-hover:text-gray-900" />
              </a>
              <a
                href={socialLinks.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors group border border-gray-100"
              >
                <Youtube size={18} className="text-gray-600 group-hover:text-gray-900" />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {[
                { name: "Home", href: "/" },
                { name: "Products", href: "/products" },
                { name: "Blogs", href: "/blogs" },
                { name: "About Us", href: "/about" },
                { name: "Contact Us", href: "/contact" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-600 hover:text-gray-900 text-sm flex items-center group"
                  >
                    <ChevronRight size={14} className="mr-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Column */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
              Support
            </h3>
            <ul className="space-y-2">
              {[
                { name: "My Account", href: "/profile" },
                { name: "My Orders", href: "/orders" },
                { name: "Wishlist", href: "/wishlist" },
                { name: "Track Order", href: "/track" },
                { name: "FAQs", href: "/faqs" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-600 hover:text-gray-900 text-sm flex items-center group"
                  >
                    <ChevronRight size={14} className="mr-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Mail size={18} className="text-gray-400 shrink-0 mt-0.5" />
                <span className="text-sm text-gray-600">{contactInfo.email}</span>
              </li>
              <li className="flex items-start space-x-3">
                <Phone size={18} className="text-gray-400 shrink-0 mt-0.5" />
                <span className="text-sm text-gray-600">{contactInfo.phone}</span>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-gray-400 shrink-0 mt-0.5" />
                <span className="text-sm text-gray-600">{contactInfo.address}</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="w-4.5 shrink-0" />
                <span className="text-sm text-gray-500">{contactInfo.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Features Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 pt-8 border-t border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-white/80 backdrop-blur-sm rounded-lg shadow-sm border border-gray-100">
              <Truck size={20} style={{ color: primaryColor }} />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900">Free Shipping</p>
              <p className="text-xs text-gray-500">On orders above ₹500</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-white/80 backdrop-blur-sm rounded-lg shadow-sm border border-gray-100">
              <Shield size={20} style={{ color: primaryColor }} />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900">Secure Payment</p>
              <p className="text-xs text-gray-500">100% secure transactions</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-white/80 backdrop-blur-sm rounded-lg shadow-sm border border-gray-100">
              <RefreshCw size={20} style={{ color: primaryColor }} />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900">Easy Returns</p>
              <p className="text-xs text-gray-500">7 days return policy</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-white/80 backdrop-blur-sm rounded-lg shadow-sm border border-gray-100">
              <Heart size={20} style={{ color: primaryColor }} />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900">24/7 Support</p>
              <p className="text-xs text-gray-500">Dedicated customer service</p>
            </div>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 mt-8 border-t border-gray-200">
          <p className="text-sm text-gray-500 mb-4 sm:mb-0">
            © {currentYear} {displayName}. All rights reserved.
          </p>

          <div className="flex items-center space-x-4">
            <CreditCard size={20} className="text-gray-400" />
            <span className="text-sm text-gray-500">We accept:</span>
            <div className="flex space-x-2">
              <div className="px-2 py-1 bg-white/80 backdrop-blur-sm rounded text-xs font-medium text-gray-700 border border-gray-100">
                Visa
              </div>
              <div className="px-2 py-1 bg-white/80 backdrop-blur-sm rounded text-xs font-medium text-gray-700 border border-gray-100">
                Mastercard
              </div>
              <div className="px-2 py-1 bg-white/80 backdrop-blur-sm rounded text-xs font-medium text-gray-700 border border-gray-100">
                UPI
              </div>
              <div className="px-2 py-1 bg-white/80 backdrop-blur-sm rounded text-xs font-medium text-gray-700 border border-gray-100">
                COD
              </div>
            </div>
          </div>
        </div>

        {/* Legal Links */}
        <div className="flex flex-wrap justify-center gap-4 pt-2 text-xs text-gray-400">
          <Link href="/privacy-policy" className="hover:text-gray-600 transition-colors">
            Privacy Policy
          </Link>
          <span>•</span>
          <Link href="/shipping-policy" className="hover:text-gray-600 transition-colors">
            Shipping Policy
          </Link>
          <span>•</span>
          <Link href="/terms-of-service" className="hover:text-gray-600 transition-colors">
            Terms of service
          </Link>
          <span>•</span>
          <Link href="/refund-policy" className="hover:text-gray-600 transition-colors">
            Refund Policy
          </Link>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="relative bg-white/80 backdrop-blur-sm py-2.5 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs text-gray-500">
            Designed with <Heart size={12} className="inline text-red-500 fill-red-500" /> by {displayName} Team
          </p>
        </div>
      </div>
    </footer>
  );
}