'use client';

import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Play, Star, Shield, Truck, Sparkles, Leaf, Zap } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';

interface HeroContentProps {
  theme: any;
  brand: string;
}

// Brand-specific content
const getContent = (brand: string, theme: any) => {
  const isMagikPro = brand === 'magikpro';
  
  return {
    badge: isMagikPro 
      ? { text: "⚡ Tech Innovation", color: theme.primary }
      : { text: "🌿 Natural Wellness", color: theme.primary },
    heading: isMagikPro ? (
      <>
        <span className="text-gray-900">Transform Your </span>
        <span style={{ color: theme.primary }}>Digital World</span>
        <span className="text-gray-900"> with</span>
        <br />
        <span className="text-gray-900">Innovative Solutions</span>
      </>
    ) : (
      <>
        <span className="text-gray-900">Embrace </span>
        <span style={{ color: theme.primary }}>Natural Wellness</span>
        <span className="text-gray-900"> for a</span>
        <br />
        <span className="text-gray-900">Healthier Tomorrow</span>
      </>
    ),
    description: isMagikPro 
      ? "Discover cutting-edge technology products designed to elevate your digital experience. From powerful devices to smart solutions, we bring innovation to your doorstep."
      : "Experience the power of nature with our premium organic products. Carefully sourced and crafted to bring you the best in health and wellness.",
    benefits: isMagikPro 
      ? ["100% Authentic Products", "Free Shipping on ₹500+", "Easy Returns", "24/7 Tech Support"]
      : ["100% Organic Certified", "Free Shipping on ₹500+", "Easy Returns", "24/7 Wellness Support"],
    ctaPrimary: "Shop Now",
    ctaSecondary: "Learn More",
    ratingText: "4.8/5 from 10k+ reviews",
    trustBadges: [
      { icon: isMagikPro ? Zap : Leaf, label: isMagikPro ? "Tech Innovation" : "Organic Certified" },
      { icon: Truck, label: "Free Shipping" },
      { icon: Shield, label: "100% Secure" }
    ]
  };
};

const images = [
  {
    url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    alt: "Premium Products",
    badge: "Best Seller"
  },
  {
    url: "https://images.unsplash.com/photo-1571781926291-c4771fd6cedd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    alt: "Happy Customer",
    badge: "Trusted by 10k+"
  },
  {
    url: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    alt: "Quality Products",
    badge: "Premium Quality"
  },
  {
    url: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    alt: "Fast Delivery",
    badge: "Express Delivery"
  }
];

export default function HeroContent({ theme, brand }: HeroContentProps) {
  const [currentImage, setCurrentImage] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const content = getContent(brand, theme);
  const isMagikPro = brand === 'magikpro';

  // Auto slide
  useEffect(() => {
    if (isHovered) return;
    
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, [isHovered]);

  return (
    <section className="py-20 bg-linear-to-b from-white to-gray-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column - Content (60% width) - lg:col-span-7 (58.33%) */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-7"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-linear-to-r from-gray-100 to-white shadow-sm border border-gray-100"
            >
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: theme.primary }} />
              <span className="text-sm font-medium" style={{ color: theme.primary }}>
                {content.badge.text}
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.2] tracking-tight"
            >
              {content.heading}
            </motion.h1>

            {/* Description */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-lg text-gray-600 leading-relaxed max-w-xl"
            >
              {content.description}
            </motion.p>

            {/* Benefits Grid - 2x2 Layout */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="grid grid-cols-2 gap-4 pt-2"
            >
              {content.benefits.map((benefit, idx) => (
                <div key={idx} className="flex items-center space-x-3 group">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center bg-green-100 group-hover:scale-110 transition-transform">
                    <CheckCircle size={14} className="text-green-600" />
                  </div>
                  <span className="text-sm text-gray-700 font-medium">{benefit}</span>
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <Link
                href="/products"
                className="group inline-flex items-center justify-center space-x-2 px-8 py-3.5 rounded-xl text-white font-semibold transition-all duration-300 transform hover:scale-[1.02] hover:shadow-xl active:scale-95"
                style={{ backgroundColor: theme.primary }}
              >
                <span>{content.ctaPrimary}</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/about"
                className="group inline-flex items-center justify-center space-x-2 px-8 py-3.5 rounded-xl border-2 border-gray-200 text-gray-700 font-semibold hover:border-gray-300 hover:bg-gray-50 transition-all duration-300"
              >
                <Play size={18} className="group-hover:scale-110 transition-transform" />
                <span>{content.ctaSecondary}</span>
              </Link>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap items-center gap-6 pt-4 border-t border-gray-100"
            >
              {/* Rating */}
              <div className="flex items-center space-x-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-sm text-gray-600">{content.ratingText}</span>
              </div>

              {/* Trust Badges */}
              <div className="flex items-center gap-4">
                {content.trustBadges.map((badge, idx) => {
                  const Icon = badge.icon;
                  return (
                    <div key={idx} className="flex items-center space-x-1.5">
                      <Icon size={16} className="text-gray-500" />
                      <span className="text-xs text-gray-500">{badge.label}</span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Image Carousel (40% width) - lg:col-span-5 */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 relative"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* Main Image Card */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <div className="aspect-4/5 relative">
                {images.map((img, idx) => (
                  <div
                    key={idx}
                    className={`absolute inset-0 transition-all duration-700 ease-out ${
                      idx === currentImage 
                        ? 'opacity-100 scale-100' 
                        : 'opacity-0 scale-110'
                    }`}
                  >
                    <img
                      src={img.url}
                      alt={img.alt}
                      className="w-full h-full object-cover"
                    />
                    {/* Image Badge */}
                    <div className="absolute bottom-4 left-4">
                      <span className="px-2.5 py-1 bg-black/60 backdrop-blur-sm rounded-full text-white text-xs font-medium">
                        {img.badge}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-linear-to-t from-black/20 via-transparent to-transparent" />

              {/* Image Indicators */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
                {images.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImage(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === currentImage 
                        ? 'w-6 bg-white' 
                        : 'w-1.5 bg-white/60 hover:bg-white/80'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Floating Stats Card */}
            <motion.div
              initial={{ opacity: 0, y: 20, x: -10 }}
              animate={{ opacity: 1, y: 0, x: 0 }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-5 -left-5 bg-white rounded-xl shadow-xl p-3 min-w-35 border border-gray-100"
            >
              <div className="flex items-center space-x-3">
                <div 
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${theme.primary}15` }}
                >
                  {isMagikPro ? (
                    <Zap size={20} style={{ color: theme.primary }} />
                  ) : (
                    <Leaf size={20} style={{ color: theme.primary }} />
                  )}
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900 leading-none">10k+</p>
                  <p className="text-xs text-gray-500">Happy Customers</p>
                </div>
              </div>
            </motion.div>

            {/* Floating Trust Badge */}
            <motion.div
              initial={{ opacity: 0, x: 20, y: -10 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ delay: 0.7 }}
              className="absolute -top-5 -right-5 bg-white rounded-xl shadow-xl p-3 border border-gray-100"
            >
              <div className="flex items-center space-x-2">
                <Shield size={18} style={{ color: theme.primary }} />
                <span className="text-xs font-medium text-gray-700">100% Authentic</span>
              </div>
            </motion.div>

            {/* Decorative Elements */}
            <div 
              className="absolute -z-10 -top-8 -right-8 w-32 h-32 rounded-full blur-2xl opacity-20"
              style={{ backgroundColor: theme.primary }}
            />
            <div 
              className="absolute -z-10 -bottom-8 -left-8 w-32 h-32 rounded-full blur-2xl opacity-20"
              style={{ backgroundColor: theme.secondary }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}