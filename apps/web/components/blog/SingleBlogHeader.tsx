'use client';

import { useMemo, useState } from 'react';
import { Blog } from '../../types/blog';
import { Calendar, Clock, User, ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import { formatDate, getReadingTime } from '../../lib/utils/date';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface SingleBlogHeaderProps {
  blog: Blog;
  theme: {
    primary: string;
  };
}

export default function SingleBlogHeader({ blog, theme }: SingleBlogHeaderProps) {
  const readingTime = getReadingTime(blog.content);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const imageList = useMemo(() => {
    const list = [
      ...(blog.featuredImages || []),
      blog.featuredImage || ''
    ]
      .map((img) => img.trim())
      .filter(Boolean);

    return Array.from(new Set(list));
  }, [blog.featuredImage, blog.featuredImages]);

  const goPrev = () => {
    setActiveImageIndex((prev) => (prev === 0 ? imageList.length - 1 : prev - 1));
  };

  const goNext = () => {
    setActiveImageIndex((prev) => (prev === imageList.length - 1 ? 0 : prev + 1));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative pt-10 pb-12"
    >
      {/* Back Button */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <Link
          href="/blogs"
          className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors group"
        >
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          <span>Back to Blogs</span>
        </Link>
      </div>

      {/* Featured Image */}
      {imageList.length > 0 && (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <div className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageList[activeImageIndex]}
              alt={blog.title}
              className="h-72 w-full object-cover sm:h-96 lg:h-128"
            />

            {imageList.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-gray-700 shadow transition hover:bg-white"
                  aria-label="Previous image"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-gray-700 shadow transition hover:bg-white"
                  aria-label="Next image"
                >
                  <ChevronRight size={18} />
                </button>

                <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-black/35 px-2.5 py-1.5">
                  {imageList.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveImageIndex(idx)}
                      aria-label={`Go to image ${idx + 1}`}
                      className="h-1.5 w-1.5 rounded-full bg-white/55 transition"
                      style={idx === activeImageIndex ? { backgroundColor: theme.primary } : undefined}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Title Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
          {blog.title}
        </h1>

        {/* Meta Info */}
        <div className="flex items-center justify-center space-x-6 text-gray-500">
          <div className="flex items-center space-x-2">
            <Calendar size={18} />
            <span>{formatDate(blog.createdAt)}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Clock size={18} />
            <span>{readingTime} min read</span>
          </div>
          <div className="flex items-center space-x-2">
            <User size={18} />
            <span>Admin</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}