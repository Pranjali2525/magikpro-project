'use client';

import { useEffect, useState, useRef } from 'react';
import { Testimonial } from '../../types/home';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote, Sparkles } from 'lucide-react';

interface TestimonialsProps {
  testimonials: Testimonial[];
  theme: {
    primary: string;
    secondary?: string;
  };
}

export default function Testimonials({ testimonials, theme }: TestimonialsProps) {
  const [currentPage, setCurrentPage] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Responsive breakpoints
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      setIsMobile(width < 640);
      setIsTablet(width >= 640 && width < 1024);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (!testimonials || testimonials.length === 0) return null;

  // Number of cards per page based on screen size
  const getCardsPerPage = () => {
    if (isMobile) return 1;
    if (isTablet) return 2;
    return 3;
  };

  const cardsPerPage = getCardsPerPage();
  const totalPages = Math.ceil(testimonials.length / cardsPerPage);
  const startIndex = currentPage * cardsPerPage;
  const visibleTestimonials = testimonials.slice(startIndex, startIndex + cardsPerPage);

  const handleNext = () => {
    if (currentPage < totalPages - 1) {
      setDirection(1);
      setCurrentPage(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentPage > 0) {
      setDirection(-1);
      setCurrentPage(prev => prev - 1);
    }
  };

  // Helper to truncate long text
  const truncateText = (text: string, maxLength: number = 140) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength).trim() + '...';
  };

  // Gradient card border effect on hover
  const gradientBorder = {
    background: `linear-gradient(135deg, ${theme.primary}20, ${theme.secondary || theme.primary}20)`,
  };

  return (
    <section className="py-15 overflow-hidden relative bg-gradient-to-b from-white via-white to-gray-50/30">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-[120px] opacity-20"
          style={{ backgroundColor: theme.primary }}
        />
        <div 
          className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full blur-[120px] opacity-20"
          style={{ backgroundColor: theme.secondary || theme.primary }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header with Enhanced Styling */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 md:mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-50 border border-gray-100 mb-6">
            <Sparkles size={16} style={{ color: theme.primary }} />
            <span className="text-sm font-medium text-gray-600">Testimonials</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 mb-4">
            What Our <span className="relative inline-block">
              <span style={{ color: theme.primary }}>Customers Say</span>
              <div 
                className="absolute -bottom-2 left-0 w-full h-1 rounded-full opacity-60"
                style={{ backgroundColor: theme.primary }}
              />
            </span>
          </h2>
          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            Real stories from real people who love our products
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="relative" ref={containerRef}>
          {/* Navigation Buttons - Premium Design */}
          {totalPages > 1 && (
            <>
              <motion.button
                onClick={handlePrev}
                disabled={currentPage === 0}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`absolute -left-18 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white shadow-lg border border-gray-100 flex items-center justify-center transition-all duration-300 hover:shadow-xl disabled:opacity-40 disabled:cursor-not-allowed ${
                  currentPage !== 0 ? 'hover:bg-gray-900 hover:text-white hover:border-gray-900' : ''
                }`}
                aria-label="Previous testimonials"
              >
                <ChevronLeft className="w-5 h-5" />
              </motion.button>

              <motion.button
                onClick={handleNext}
                disabled={currentPage === totalPages - 1}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`absolute -right-18 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white shadow-lg border border-gray-100 flex items-center justify-center transition-all duration-300 hover:shadow-xl disabled:opacity-40 disabled:cursor-not-allowed ${
                  currentPage !== totalPages - 1 ? 'hover:bg-gray-900 hover:text-white hover:border-gray-900' : ''
                }`}
                aria-label="Next testimonials"
              >
                <ChevronRight className="w-5 h-5" />
              </motion.button>
            </>
          )}

          {/* Cards Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, x: direction === 1 ? 40 : -40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction === 1 ? -40 : 40 }}
              transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
              className={`grid gap-7 ${
                isMobile ? 'grid-cols-1' : isTablet ? 'grid-cols-2' : 'grid-cols-3'
              }`}
            >
              {visibleTestimonials.map((testimonial, idx) => (
                <motion.div
                  key={testimonial.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  whileHover={{ y: -8 }}
                  className="group relative bg-blue shadow-md rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-2xl"
                >
                  {/* Gradient Border Effect on Hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={gradientBorder} />
                  
                  {/* Decorative Top Gradient Line */}
                  <div 
                    className="absolute top-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: `linear-gradient(90deg, ${theme.primary}, ${theme.secondary || theme.primary})` }}
                  />

                  {/* Card Content */}
                  <div className="relative p-6 md:p-7">
                    {/* Quote Icon - Floating */}
                    <div 
                      className="absolute -top-2 -right-2 w-12 h-12 rounded-full flex items-center justify-center opacity-10 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"
                      style={{ backgroundColor: theme.primary }}
                    >
                      <Quote size={20} style={{ color: theme.primary }} />
                    </div>

                    {/* Rating with Animation */}
                    <div className="flex items-center gap-1 mb-5">
                      {[...Array(5)].map((_, starIdx) => (
                        <motion.div
                          key={starIdx}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: idx * 0.05 + starIdx * 0.03 }}
                        >
                          <Star
                            size={18}
                            className={starIdx < testimonial.rating 
                              ? 'fill-yellow-400 text-yellow-400 drop-shadow-sm' 
                              : 'text-gray-200'
                            }
                          />
                        </motion.div>
                      ))}
                    </div>

                    {/* Content with Styling */}
                    <div className="relative mb-5">
                      <div className="absolute -top-1 -left-2 text-4xl text-gray-100 font-serif opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        "
                      </div>
                      <p className="text-gray-600 text-sm leading-relaxed line-clamp-4 min-h-[88px] relative z-10">
                        {truncateText(testimonial.content, 140)}
                      </p>
                    </div>

                    {/* Author Section */}
                    <div className="flex items-center gap-3 pt-4 mt-2 border-t border-gray-100 group-hover:border-transparent transition-colors duration-300">
                      {/* Avatar with Pulse Effect */}
                      <div className="relative">
                        {testimonial.avatar ? (
                          <div className="relative">
                            <img
                              src={testimonial.avatar}
                              alt={testimonial.name}
                              className="w-11 h-11 rounded-full object-cover ring-2 ring-gray-100 group-hover:ring-opacity-50 transition-all duration-300"
                            />
                            <div 
                              className="absolute inset-0 rounded-full animate-ping opacity-0 group-hover:opacity-75 transition-opacity duration-500 pointer-events-none"
                              style={{ backgroundColor: `${theme.primary}30` }}
                            />
                          </div>
                        ) : (
                          <div 
                            className="w-11 h-11 rounded-full flex items-center justify-center text-white font-semibold shadow-md transition-all duration-300 group-hover:scale-105"
                            style={{ background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary || theme.primary})` }}
                          >
                            {testimonial.name.charAt(0).toUpperCase()}
                          </div>
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-gray-900 truncate group-hover:text-gray-900 transition-colors">
                          {testimonial.name}
                        </p>
                        <p className="text-xs text-gray-500 truncate flex items-center gap-1">
                          {testimonial.role || 'Verified Customer'}
                          <span className="w-1 h-1 rounded-full bg-gray-300" />
                          <span className="text-green-500 font-medium">✓ Verified</span>
                        </p>
                      </div>

                      {/* Verified Badge with Animation */}
                      <motion.div 
                        whileHover={{ scale: 1.1 }}
                        className="w-7 h-7 rounded-full bg-green-50 flex items-center justify-center shadow-sm group-hover:shadow transition-all duration-300"
                      >
                        <svg className="w-3.5 h-3.5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                      </motion.div>
                    </div>

                    {/* Decorative Dot Pattern */}
                    <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="flex gap-1">
                        {[...Array(3)].map((_, i) => (
                          <div 
                            key={i}
                            className="w-1 h-1 rounded-full"
                            style={{ backgroundColor: theme.primary }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Enhanced Pagination Dots */}
          {totalPages > 1 && (
            <div className="flex justify-center gap-3 mt-12">
              {Array.from({ length: totalPages }).map((_, idx) => (
                <motion.button
                  key={idx}
                  onClick={() => {
                    setDirection(idx > currentPage ? 1 : -1);
                    setCurrentPage(idx);
                  }}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  className="transition-all duration-300 focus:outline-none"
                  aria-label={`Go to page ${idx + 1}`}
                >
                  <div 
                    className={`rounded-full transition-all duration-300 ${
                      idx === currentPage 
                        ? 'w-8 h-2' 
                        : 'w-2 h-2 bg-gray-300 hover:bg-gray-400'
                    }`}
                    style={{
                      backgroundColor: idx === currentPage ? theme.primary : undefined,
                      width: idx === currentPage ? '32px' : '8px',
                      height: '8px'
                    }}
                  />
                </motion.button>
              ))}
            </div>
          )}
        </div>

        {/* Trust Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center gap-4 px-6 py-3 rounded-full bg-white/80 backdrop-blur-sm border border-gray-100 shadow-sm">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="text-sm font-medium text-gray-700">Trusted by 10,000+ customers</span>
            <div className="w-px h-4 bg-gray-200" />
            <div className="flex items-center gap-1">
              <span className="text-sm font-semibold" style={{ color: theme.primary }}>4.9</span>
              <span className="text-sm text-gray-500">/5</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}