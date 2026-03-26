'use client';

import { useEffect, useState } from 'react';
import { Testimonial } from '../../types/home';
import { AnimatePresence, motion } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

interface TestimonialsProps {
  testimonials: Testimonial[];
  theme: {
    primary: string;
  };
}

export default function Testimonials({ testimonials, theme }: TestimonialsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Treat <= 768px as mobile for this section.
    const mq = window.matchMedia("(max-width: 768px)");
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener?.("change", sync);
    return () => mq.removeEventListener?.("change", sync);
  }, []);

  if (!testimonials || testimonials.length === 0) return null;

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const visibleIndices =
    testimonials.length === 1
      ? [currentIndex]
      : isMobile
        ? [currentIndex]
        : [currentIndex, (currentIndex + 1) % testimonials.length];

  return (
    <section className="pt-16 pb-24 overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-b from-gray-50/50 to-white -z-10" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16 md:mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 mb-6">
            What Our <span style={{ color: theme.primary }}>Customers Say</span>
          </h2>
          <div className="w-16 h-1.5 mx-auto rounded-full" style={{ backgroundColor: theme.primary }} />
        </motion.div>

        {/* Two-up testimonial slider */}
        <div className="relative max-w-[1280px] mx-auto px-6 md:px-12">
          {testimonials.length > 1 && (
            <>
              <motion.button
                onClick={handlePrev}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="absolute -left-2 md:-left-5 top-1/2 z-20 -translate-y-1/2 w-11 h-11 rounded-full border border-stone-300 bg-white/95 backdrop-blur flex items-center justify-center text-stone-700 shadow-sm transition-all hover:bg-stone-900 hover:text-white hover:border-stone-900"
                aria-label="Previous review"
              >
                <ChevronLeft className="w-5 h-5" />
              </motion.button>

              <motion.button
                onClick={handleNext}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="absolute -right-2 md:-right-5 top-1/2 z-20 -translate-y-1/2 w-11 h-11 rounded-full border border-stone-300 bg-white/95 backdrop-blur flex items-center justify-center text-stone-700 shadow-sm transition-all hover:bg-stone-900 hover:text-white hover:border-stone-900"
                aria-label="Next review"
              >
                <ChevronRight className="w-5 h-5" />
              </motion.button>
            </>
          )}

          <div className="relative overflow-hidden min-h-[320px] md:min-h-[340px]">
            <AnimatePresence initial={false} mode="sync" custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={{
                  enter: (dir: 1 | -1) => ({
                    x: dir === 1 ? 260 : -260,
                    opacity: 0
                  }),
                  center: { x: 0, opacity: 1 },
                  exit: (dir: 1 | -1) => ({
                    x: dir === 1 ? -260 : 260,
                    opacity: 0
                  }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className={`grid gap-6 ${isMobile ? 'grid-cols-1' : testimonials.length === 1 ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'} w-full`}
                style={{ position: "absolute", inset: 0, willChange: "transform" }}
              >
                {visibleIndices.map((idx) => {
                  const testimonial = testimonials[idx];
                  if (!testimonial) return null;

                  return (
                    <article
                      key={`${testimonial.id}-${idx}`}
                      className="relative rounded-3xl border border-stone-200 bg-white p-7 md:p-8 shadow-[0_10px_30px_rgba(0,0,0,0.06)] min-h-[290px] md:min-h-[300px] flex flex-col"
                    >
                      <div className="flex items-center gap-3 mb-5">
                        {testimonial.avatar ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover ring-2 ring-stone-100" />
                        ) : (
                          <div className="w-12 h-12 rounded-full flex items-center justify-center text-white text-base font-semibold" style={{ backgroundColor: theme.primary }}>
                            {testimonial.name.charAt(0)}
                          </div>
                        )}
                        <div>
                          <p className="text-base font-semibold text-stone-900">{testimonial.name}</p>
                          <p className="text-xs text-stone-500">{testimonial.role || 'Verified Customer'}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 mb-4">
                        {[...Array(5)].map((_, starIndex) => (
                          <Star
                            key={starIndex}
                            size={16}
                            className={starIndex < testimonial.rating ? 'fill-amber-400 text-amber-400' : 'text-stone-200'}
                          />
                        ))}
                      </div>

                      <p className="text-stone-700 text-sm md:text-[15px] leading-7 break-words line-clamp-7">
                        {testimonial.content}
                      </p>

                      <span
                        className="absolute -bottom-3 left-14 h-6 w-6 rotate-45 border-b border-r border-stone-200 bg-white"
                        aria-hidden="true"
                      />
                    </article>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

      </div>
    </section>
  );
}