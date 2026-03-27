'use client';

import { useState, useEffect } from 'react';
import { Banner } from '../../types/home';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';

interface HeroSliderProps {
  banners: Banner[];
  theme: any;
  autoPlayInterval?: number;
}

export default function HeroSlider({ banners, theme, autoPlayInterval = 5000 }: HeroSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    if (banners.length <= 1) return;

    const timer = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, autoPlayInterval);

    return () => clearInterval(timer);
  }, [banners.length, autoPlayInterval]);

  const handlePrevious = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % banners.length);
  };

  if (!banners.length) {
    return (
      <div className="relative h-125 md:h-150 lg:h-175 bg-linear-to-r from-gray-900 to-gray-700">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Welcome to {theme.displayName}</h1>
            <p className="text-xl md:text-2xl opacity-90">Discover amazing products</p>
          </div>
        </div>
      </div>
    );
  }

  const banner = banners[currentIndex];

  return (
    <div className="relative h-125 md:h-150 lg:h-105 overflow-hidden m-10 rounded-2xl">
      {/* Background Image with Overlay */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 z-10" />
          <img
            src={banner?.image}
            alt={banner?.title}
            className="w-full h-full object-cover"
          />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      {/* <div className="absolute inset-0 z-20 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-2xl text-white"
          >
            {banner?.subtitle && (
              <p className="text-lg md:text-xl mb-2 opacity-90">{banner.subtitle}</p>
            )}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4">
              {banner?.title}
            </h1>
            {banner?.description && (
              <p className="text-lg md:text-xl mb-8 opacity-90 max-w-xl">
                {banner.description}
              </p>
            )}
            {banner?.link && (
              <Link
                href={banner.link}
                className="inline-flex items-center px-6 py-3 rounded-lg text-white font-semibold text-lg transition-all transform hover:scale-105 shadow-lg"
                style={{ backgroundColor: banner.buttonColor || theme.primary }}
              >
                {banner.buttonText || 'Shop Now'}
              </Link>
            )}
          </motion.div>
        </div>
      </div> */}

      {/* Navigation Buttons */}
      {banners.length > 1 && (
        <>
          <button
            onClick={handlePrevious}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 z-30 p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 z-30 p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors"
          >
            <ChevronRight size={24} />
          </button>
        </>
      )}

      {/* Dots Indicator */}
      {banners.length > 1 && (
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-30 flex space-x-2">
          {banners.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setDirection(index > currentIndex ? 1 : -1);
                setCurrentIndex(index);
              }}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentIndex
                  ? 'w-8 bg-white'
                  : 'bg-white/50 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}