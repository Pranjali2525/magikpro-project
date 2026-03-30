"use client";

import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Youtube,
  Truck,
  Shield,
  RefreshCw,
  HeadphonesIcon,
  ArrowUpRight,
  Heart,
  Send,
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
  const currentYear = new Date().getFullYear();

  const contactInfo = {
    email: isMagikPro ? "support@magikpro.com" : "info@nutrinative.com",
    phone: isMagikPro ? "+91 98765 43210" : "+91 98765 43211",
    address: isMagikPro
      ? "123 Tech Park, Andheri East, Mumbai - 400001"
      : "456 Wellness Street, Indiranagar, Bangalore - 560001",
  };

  const socialLinks = [
    { icon: Facebook, href: `https://facebook.com/${brand}`, label: "Facebook" },
    { icon: Instagram, href: `https://instagram.com/${brand}`, label: "Instagram" },
    { icon: Youtube, href: `https://youtube.com/${brand}`, label: "YouTube" },
  ];

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: "Blogs", href: "/blogs" },
    { name: "About Us", href: "/about" },
    { name: "Contact Us", href: "/contact" },
  ];

  const supportLinks = [
    { name: "My Account", href: "/profile" },
    { name: "My Orders", href: "/orders" },
    { name: "Track Order", href: "/track" },
    { name: "FAQs", href: "/faqs" },
    { name: "Refund Policy", href: "/refund-policy" },
  ];

  const trustBadges = [
    { icon: Truck, title: "Free Shipping", sub: "Orders above ₹500" },
    { icon: Shield, title: "Secure Payment", sub: "100% safe checkout" },
    { icon: RefreshCw, title: "Easy Returns", sub: "7-day return policy" },
    { icon: HeadphonesIcon, title: "24/7 Support", sub: "Always here for you" },
  ];

  // Brand personality text
  const tagline = isMagikPro
    ? "Fuel your body. Elevate your life."
    : "Real flavour. Real heritage. Real goodness.";

  const newsletterNote = isMagikPro
    ? "Get wellness tips & exclusive drink drops."
    : "Get recipes, chutney secrets & offers.";

  return (
    <footer className="relative bg-gray-50 overflow-hidden border-t border-gray-100">

      {/* ── Decorative background shapes (light) ── */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        {/* Large faint circle top-right */}
        <div
          className="absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full opacity-[0.07]"
          style={{ backgroundColor: primaryColor }}
        />
        {/* Small circle bottom-left */}
        <div
          className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full opacity-[0.05]"
          style={{ backgroundColor: primaryColor }}
        />
        {/* Dot grid pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.35]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1" fill="#d1d5db" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
      </div>

      {/* ── Trust strip ── */}
      <div className="relative border-b border-gray-200 bg-white/70 backdrop-blur-sm">
        {/* Brand colored top accent line */}
        <div
          className="absolute top-0 left-0 right-0 h-[3px]"
          style={{ background: `linear-gradient(90deg, transparent 0%, ${primaryColor} 40%, ${primaryColor} 60%, transparent 100%)` }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {trustBadges.map(({ icon: Icon, title, sub }) => (
              <div key={title} className="flex items-center gap-3 group">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:shadow-sm"
                  style={{
                    backgroundColor: `${primaryColor}12`,
                    border: `1.5px solid ${primaryColor}25`,
                  }}
                >
                  <Icon size={17} style={{ color: primaryColor }} />
                </div>
                <div>
                  <p className="text-gray-800 text-sm font-semibold leading-tight">{title}</p>
                  <p className="text-gray-400 text-xs mt-0.5">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Main footer body ── */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">

          {/* ── Brand column ── */}
          <div className="lg:col-span-4 space-y-5">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center font-black text-lg text-white shadow-sm"
                style={{ background: `linear-gradient(135deg, ${primaryColor}ee, ${primaryColor}99)` }}
              >
                {isMagikPro ? "M" : "N"}
              </div>
              <div>
                <span className="text-gray-900 text-xl font-bold tracking-tight block leading-none">{displayName}</span>
                <span className="text-xs text-gray-400 font-normal">{isMagikPro ? "Health Drinks" : "Traditional Chutneys"}</span>
              </div>
            </div>

            {/* Tagline */}
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              {tagline}
            </p>

            {/* Fun brand stat pills */}
            <div className="flex flex-wrap gap-2">
              {(isMagikPro
                ? ["🌿 100% Natural", "⚡ Energy Boost", "🧪 Lab Tested"]
                : ["🌶️ Authentic Recipe", "🏺 Traditional", "🌱 No Preservatives"]
              ).map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-3 py-1 rounded-full font-medium border"
                  style={{
                    backgroundColor: `${primaryColor}0D`,
                    borderColor: `${primaryColor}25`,
                    color: primaryColor,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Newsletter */}
            <div className="pt-1">
              <p className="text-gray-700 text-xs font-semibold uppercase tracking-widest mb-1">Newsletter</p>
              <p className="text-gray-400 text-xs mb-2.5">{newsletterNote}</p>
              <div className="flex items-center gap-2">
                <input
                  type="email"
                  placeholder="you@email.com"
                  className="flex-1 bg-white border border-gray-200 text-gray-800 text-sm rounded-xl px-3 py-2.5 placeholder:text-gray-300 focus:outline-none focus:border-gray-400 transition-colors shadow-sm"
                />
                <button
                  style={{ backgroundColor: primaryColor }}
                  className="w-10 h-10 rounded-xl text-white flex items-center justify-center hover:opacity-90 transition-opacity shrink-0 shadow-sm"
                  aria-label="Subscribe"
                >
                  <Send size={15} />
                </button>
              </div>
            </div>

            {/* Socials */}
            <div className="flex gap-2 pt-1">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-white/30 hover:bg-white/10 transition-all"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* ── Quick Links ── */}
          <div className="lg:col-span-2">
            <h4 className="text-gray-900 text-xs font-bold uppercase tracking-widest mb-5 flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm" style={{ backgroundColor: primaryColor }} />
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-500 hover:text-gray-900 text-sm transition-colors flex items-center gap-1.5 group"
                  >
                    <ArrowUpRight
                      size={12}
                      className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
                      style={{ color: primaryColor }}
                    />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Support ── */}
          <div className="lg:col-span-2">
            <h4 className="text-gray-900 text-xs font-bold uppercase tracking-widest mb-5 flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm" style={{ backgroundColor: primaryColor }} />
              Support
            </h4>
            <ul className="space-y-3">
              {supportLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-500 hover:text-gray-900 text-sm transition-colors flex items-center gap-1.5 group"
                  >
                    <ArrowUpRight
                      size={12}
                      className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
                      style={{ color: primaryColor }}
                    />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Contact ── */}
          <div className="lg:col-span-4">
            <h4 className="text-gray-900 text-xs font-bold uppercase tracking-widest mb-5 flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm" style={{ backgroundColor: primaryColor }} />
              Get in Touch
            </h4>

            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="group flex items-start gap-3 p-3 rounded-xl bg-white border border-gray-100 hover:border-gray-200 hover:shadow-sm transition-all"
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                    style={{ backgroundColor: `${primaryColor}12` }}
                  >
                    <Mail size={14} style={{ color: primaryColor }} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-gray-400 text-xs mb-0.5">Email us</p>
                    <p className="text-gray-700 text-sm group-hover:text-gray-900 transition-colors truncate">{contactInfo.email}</p>
                  </div>
                </a>
              </li>

              <li>
                <a
                  href={`tel:${contactInfo.phone}`}
                  className="group flex items-start gap-3 p-3 rounded-xl bg-white border border-gray-100 hover:border-gray-200 hover:shadow-sm transition-all"
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                    style={{ backgroundColor: `${primaryColor}12` }}
                  >
                    <Phone size={14} style={{ color: primaryColor }} />
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs mb-0.5">Call us</p>
                    <p className="text-gray-700 text-sm group-hover:text-gray-900 transition-colors">{contactInfo.phone}</p>
                  </div>
                </a>
              </li>

              <li>
                <div className="flex items-start gap-3 p-3 rounded-xl bg-white border border-gray-100">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                    style={{ backgroundColor: `${primaryColor}12` }}
                  >
                    <MapPin size={14} style={{ color: primaryColor }} />
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs mb-0.5">Find us</p>
                    <p className="text-gray-600 text-sm leading-relaxed">{contactInfo.address}</p>
                  </div>
                </div>
              </li>
            </ul>

            {/* Live hours chip */}
            <div
              className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border"
              style={{
                backgroundColor: `${primaryColor}0D`,
                borderColor: `${primaryColor}25`,
                color: primaryColor,
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full animate-pulse"
                style={{ backgroundColor: primaryColor }}
              />
              Mon–Sat · 10 AM – 7 PM IST
            </div>
          </div>
        </div >
      </div >

      {/* ── Bottom bar ── */}
      < div className="relative border-t border-gray-200 bg-white/60 backdrop-blur-sm" >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">

            {/* Legal */}
            <div className="flex flex-wrap items-center gap-x-1 gap-y-1">
              {[
                { name: "Privacy Policy", href: "/privacy-policy" },
                { name: "Terms of Service", href: "/terms-of-service" },
                { name: "Shipping Policy", href: "/shipping-policy" },
                { name: "Refund Policy", href: "/refund-policy" },
              ].map((link, i, arr) => (
                <span key={link.name} className="flex items-center gap-1">
                  <Link href={link.href} className="text-gray-400 hover:text-gray-700 text-xs transition-colors px-1">
                    {link.name}
                  </Link>
                  {i < arr.length - 1 && <span className="text-gray-200 text-xs">|</span>}
                </span>
              ))}
            </div>

            {/* Right — payments + copyright */}
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <div className="flex items-center gap-1.5">
                {["Visa", "MC", "UPI", "COD"].map((p) => (
                  <span
                    key={p}
                    className="px-2 py-0.5 rounded-md bg-gray-100 border border-gray-200 text-gray-500 text-[10px] font-semibold tracking-wide"
                  >
                    {p}
                  </span>
                ))}
              </div>
              <span className="text-gray-400 text-xs">
                © {currentYear} {displayName}. All rights reserved.
              </span>
            </div>
          </div>
        </div>
      </div >

      {/* ── Made with love ── */}
      < div className="relative py-2.5 bg-gray-100/80 text-center border-t border-gray-200" >
        <p className="text-xs text-gray-400">
          Made with <Heart size={10} className="inline text-red-400 fill-red-400 mx-0.5" /> by the {displayName} Team
        </p>
      </div >
    </footer >
  );
}