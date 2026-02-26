'use client';

import { Blog } from '../../types/blog';
import { Calendar, Clock, User, ArrowLeft } from 'lucide-react';
import { formatDate, getReadingTime } from '../../lib/utils/date';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface SingleBlogHeaderProps {
  blog: Blog;
  theme: any;
}

export default function SingleBlogHeader({ blog, theme }: SingleBlogHeaderProps) {
  const readingTime = getReadingTime(blog.content);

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
      {blog.featuredImage && (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <div className="rounded-2xl overflow-hidden shadow-2xl">
            <img
              src={blog.featuredImage}
              alt={blog.title}
              className="w-full h-auto"
            />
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