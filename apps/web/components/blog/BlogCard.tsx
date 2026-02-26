'use client';

import { BlogPreview } from '../../types/blog';
import Link from 'next/link';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { formatDate, getReadingTime } from '../../lib/utils/date';
import { motion } from 'framer-motion';

interface BlogCardProps {
  blog: BlogPreview;
  index: number;
  theme: any;
}

export default function BlogCard({ blog, index, theme }: BlogCardProps) {
  const readingTime = getReadingTime(blog.content);
  const isMagikPro = theme.name === 'magikpro';
  const brandColor = isMagikPro ? 'blue' : 'emerald';

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100"
    >
      {/* Image */}
      <Link href={`/blogs/${blog.slug}`} className="block overflow-hidden aspect-video">
        {blog.featuredImage ? (
          <img
            src={blog.featuredImage}
            alt={blog.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div 
            className="w-full h-full flex items-center justify-center"
            style={{
              background: `linear-gradient(135deg, ${theme.primary}20 0%, ${theme.secondary}20 100%)`,
            }}
          >
            <span className="text-4xl font-bold opacity-20" style={{ color: theme.primary }}>
              {blog.title.charAt(0)}
            </span>
          </div>
        )}
      </Link>

      {/* Content */}
      <div className="p-6">
        {/* Meta */}
        <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
          <div className="flex items-center space-x-1">
            <Calendar size={14} />
            <span>{formatDate(blog.createdAt)}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Clock size={14} />
            <span>{readingTime} min read</span>
          </div>
        </div>

        {/* Title */}
        <Link href={`/blogs/${blog.slug}`}>
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
            {blog.title}
          </h3>
        </Link>

        {/* Excerpt */}
        <p className="text-gray-600 mb-4 line-clamp-3">
          {blog.content.replace(/<[^>]*>/g, '').substring(0, 150)}...
        </p>

        {/* Read More */}
        <Link
          href={`/blogs/${blog.slug}`}
          className={`inline-flex items-center space-x-2 text-sm font-semibold transition-colors group-hover:space-x-3`}
          style={{ color: theme.primary }}
        >
          <span>Read More</span>
          <ArrowRight size={16} className="transition-all group-hover:translate-x-1" />
        </Link>
      </div>
    </motion.article>
  );
}