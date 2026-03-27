'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import { Announcement } from '../../types/announcement';
import { useAnnouncements } from '../../lib/hooks/useAnnouncements';
import { useActivePromos } from '../../lib/hooks/useActivePromos';
import { buildPromoMarqueeText } from '../../lib/utils/promoMarquee';
import Link from 'next/link';

interface AnnouncementBarProps {
  brand: string;
}

export default function AnnouncementBar({ brand }: AnnouncementBarProps) {
  const { announcements, loading, error } = useAnnouncements(brand);
  const { activePromos } = useActivePromos(brand);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!announcements.length) return;

    const currentAnnouncement = announcements[currentIndex];
    const duration = currentAnnouncement?.isMarquee ? 15000 : 5000;

    const timer = setInterval(() => {
      if (!isPaused) {
        setCurrentIndex((prev) => (prev + 1) % announcements.length);
      }
    }, duration);

    return () => clearInterval(timer);
  }, [announcements, currentIndex, isPaused]);

  const promoMarqueeText = buildPromoMarqueeText(activePromos);

  if (activePromos.length > 0) {
    return (
      <div
        className="relative overflow-hidden border-b border-blue-300/40 py-2 shadow-sm"
        style={{
          background: 'linear-gradient(90deg, #dbeafe 0%, #bfdbfe 50%, #dbeafe 100%)',
          color: '#1e3a8a',
        }}
      >
        <div className="promo-marquee" aria-live="polite">
          <div className="promo-marquee-track">
            {[...Array(10)].map((_, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-2 px-4 text-xs font-semibold tracking-wide sm:text-sm"
                aria-hidden={i > 0}
              >
                <Sparkles size={14} className="text-blue-600" />
                <span>{promoMarqueeText}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (loading) return null;

  if (error || !announcements.length) return null;

  const currentAnnouncement = announcements[currentIndex];
  if (!currentAnnouncement) return null;

  const renderAnnouncementContent = (announcement: Announcement) => (
    <div className="flex items-center justify-center gap-2 px-6 py-3">
      <Sparkles className="w-4 h-4 animate-pulse shrink-0 opacity-90" />
      <span className="text-sm font-medium tracking-wide uppercase text-shadow-sm">
        {announcement.message}
      </span>
      {announcement.link && <ArrowRight className="w-4 h-4 opacity-80" />}
    </div>
  );

  // If it's a marquee (sliding) announcement
  if (currentAnnouncement?.isMarquee) {
    // Calculate a dynamic duration based on message length to maintain a consistent speed.
    // A lower 'charsPerSecond' value results in a slower animation (e.g., 10 chars/sec).
    const charsPerSecond = 3;
    const calculatedDuration = currentAnnouncement.message.length / charsPerSecond;
    
    // Clamp the duration between a min and max value for better user experience.
    const marqueeDuration = Math.max(15, Math.min(60, calculatedDuration));

    return (
      <div 
        className="relative overflow-hidden border-b border-white/10 shadow-lg marquee-wrapper group"
        style={{ 
          backgroundColor: currentAnnouncement.backgroundColor,
          color: currentAnnouncement.textColor
        }}
        role="alert"
      >
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-marquee {
            display: flex;
            width: max-content;
            animation-name: marquee;
            animation-timing-function: linear;
            animation-iteration-count: infinite;
          }
          .marquee-wrapper:hover .animate-marquee {
            animation-play-state: paused;
          }
          @media (max-width: 768px) {
            .animate-marquee {
              animation-duration: ${marqueeDuration * 1.8}s !important;
            }
          }
        `}} />
        
        <div
          className="flex animate-marquee py-1"
          style={{ animationDuration: `${marqueeDuration}s` }}
        >
          {/* First set of items */}
          <div className="flex items-center shrink-0">
            {[...Array(10)].map((_, i) => (
              <div key={`start-${i}`} className="flex items-center">
                {currentAnnouncement.link ? (
                  <Link 
                    href={currentAnnouncement.link}
                    className="hover:opacity-75 transition-opacity duration-300 block"
                  >
                    {renderAnnouncementContent(currentAnnouncement)}
                  </Link>
                ) : (
                  renderAnnouncementContent(currentAnnouncement)
                )}
              </div>
            ))}
          </div>
          {/* Duplicate set for seamless loop */}
          <div className="flex items-center shrink-0" aria-hidden="true">
            {[...Array(10)].map((_, i) => (
              <div key={`end-${i}`} className="flex items-center">
                {currentAnnouncement.link ? (
                  <Link 
                    href={currentAnnouncement.link}
                    className="hover:opacity-75 transition-opacity duration-300 block"
                  >
                    {renderAnnouncementContent(currentAnnouncement)}
                  </Link>
                ) : (
                  renderAnnouncementContent(currentAnnouncement)
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Static/Sliding announcement
  return (
    <div 
        className="relative border-b border-white/10 shadow-lg overflow-hidden transition-colors duration-500 ease-in-out"
        style={{ 
          backgroundColor: currentAnnouncement?.backgroundColor,
          color: currentAnnouncement?.textColor
        }}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        role="alert"
    >
      <div className="max-w-7xl mx-auto relative min-h-11 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="absolute w-full flex justify-center"
          >
            {currentAnnouncement?.link ? (
              <Link 
                href={currentAnnouncement.link}
                className="hover:opacity-75 transition-opacity duration-300 flex items-center justify-center w-full"
              >
                {renderAnnouncementContent(currentAnnouncement)}
              </Link>
            ) : (
               renderAnnouncementContent(currentAnnouncement)
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {announcements.length > 1 && (
        <div className="absolute bottom-1.5 left-1/2 transform -translate-x-1/2 flex space-x-1.5 z-10">
          {announcements.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-1 rounded-full transition-all duration-300 ${
                idx === currentIndex 
                  ? 'bg-current w-6 opacity-100' 
                  : 'bg-current w-1.5 opacity-40 hover:opacity-70'
              }`}
              aria-label={`Go to announcement ${idx + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}