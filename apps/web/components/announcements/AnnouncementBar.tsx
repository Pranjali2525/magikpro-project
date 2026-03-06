'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { Announcement } from '../../types/announcement';
import { useAnnouncements } from '../../lib/hooks/useAnnouncements';
import Link from 'next/link';

interface AnnouncementBarProps {
  brand: string;
}

export default function AnnouncementBar({ brand }: AnnouncementBarProps) {
  const { announcements, loading, error } = useAnnouncements(brand);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!announcements.length || announcements[currentIndex]?.isMarquee) return;

    const timer = setInterval(() => {
      if (!isPaused) {
        setCurrentIndex((prev) => (prev + 1) % announcements.length);
      }
    }, 5000);

    return () => clearInterval(timer);
  }, [announcements, currentIndex, isPaused]);

  if (!isVisible || loading || error || !announcements.length) return null;

  const currentAnnouncement = announcements[currentIndex];

  // If it's a marquee (sliding) announcement
  if (currentAnnouncement?.isMarquee) {
    return (
      <div 
        className="relative overflow-hidden py-2"
        style={{ 
          backgroundColor: currentAnnouncement.backgroundColor,
          color: currentAnnouncement.textColor
        }}
      >
        <div className="absolute right-2 top-1/2 transform -translate-y-1/2 z-10 flex space-x-1">
          {/* <button
            onClick={() => setIsVisible(false)}
            className="p-1 hover:bg-black/10 rounded-full transition-colors"
          >
            <X size={16} />
          </button> */}
        </div>

        <div className="marquee-container overflow-hidden whitespace-nowrap">
          <motion.div
            className="inline-block whitespace-nowrap"
            animate={{ x: ['0%', '-100%'] }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'linear',
              repeatType: 'loop'
            }}
            onHoverStart={() => setIsPaused(true)}
            onHoverEnd={() => setIsPaused(false)}
          >
            {[...Array(3)].map((_, i) => (
              <span key={i} className="mx-4">
                {currentAnnouncement.link ? (
                  <Link 
                    href={currentAnnouncement.link}
                    className="hover:underline inline-flex items-center space-x-2"
                  >
                    <Sparkles size={16} />
                    <span>{currentAnnouncement.message}</span>
                  </Link>
                ) : (
                  <span className="inline-flex items-center space-x-2">
                    <Sparkles size={16} />
                    <span>{currentAnnouncement.message}</span>
                  </span>
                )}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    );
  }

  // Static/Sliding announcement
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={currentIndex}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        className="relative py-2 px-4 text-center"
        style={{ 
          backgroundColor: currentAnnouncement?.backgroundColor,
          color: currentAnnouncement?.textColor
        }}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {currentAnnouncement?.link ? (
          <Link 
            href={currentAnnouncement.link}
            className="hover:underline inline-flex items-center space-x-2"
          >
            <Sparkles size={16} />
            <span>{currentAnnouncement.message}</span>
          </Link>
        ) : (
          <span className="inline-flex items-center space-x-2">
            <Sparkles size={16} />
            <span>{currentAnnouncement?.message}</span>
          </span>
        )}

        {/* Navigation dots */}
        {announcements.length > 1 && (
          <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 flex space-x-1">
            {announcements.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-1.5 h-1.5 rounded-full transition-all ${
                  idx === currentIndex 
                    ? 'bg-white w-4' 
                    : 'bg-white/50 hover:bg-white/70'
                }`}
              />
            ))}
          </div>
        )}

        {/* Close button */}
        {/* <button
          onClick={() => setIsVisible(false)}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 p-1 hover:bg-black/10 rounded-full transition-colors"
        >
          <X size={16} />
        </button> */}
      </motion.div>
    </AnimatePresence>
  );
}