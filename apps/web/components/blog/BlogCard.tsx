'use client';

import { BlogPreview } from '../../types/blog';
import Link from 'next/link';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { formatDate, getReadingTime } from '../../lib/utils/date';
import { motion } from 'framer-motion';

interface BlogCardProps {
  blog: BlogPreview;
  index: number;
  theme: {
    name?: string;
    primary: string;
    secondary: string;
  };
}

export default function BlogCard({ blog, index, theme }: BlogCardProps) {
  const readingTime = getReadingTime(blog.content);
  const excerpt = blog.content.replace(/<[^>]*>/g, '').trim().slice(0, 160);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <Link href={`/blogs/${blog.slug}`} className="relative block aspect-video overflow-hidden">
        {blog.featuredImage ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={blog.featuredImage}
              alt={blog.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/30 via-transparent to-transparent" />
          </>
        ) : (
          <div 
            className="flex h-full w-full items-center justify-center"
            style={{
              background: `linear-gradient(135deg, ${theme.primary}20 0%, ${theme.secondary}20 100%)`,
            }}
          >
            <span className="text-4xl font-bold opacity-25" style={{ color: theme.primary }}>
              {blog.title.charAt(0)}
            </span>
          </div>
        )}

        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-gray-700 shadow-sm">
          Insights
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-500">
          <div className="inline-flex items-center gap-1.5">
            <Calendar size={14} />
            <span>{formatDate(blog.createdAt)}</span>
          </div>
          <div className="inline-flex items-center gap-1.5">
            <Clock size={14} />
            <span>{readingTime} min read</span>
          </div>
        </div>

        <Link href={`/blogs/${blog.slug}`}>
          <h3 className="mb-3 line-clamp-2 text-xl font-bold leading-tight text-gray-900 transition-colors group-hover:text-sky-700">
            {blog.title}
          </h3>
        </Link>

        <p className="mb-5 line-clamp-3 text-sm leading-6 text-gray-600">
          {excerpt}...
        </p>

        <Link
          href={`/blogs/${blog.slug}`}
          className="mt-auto inline-flex items-center gap-2 text-sm font-semibold transition-all group-hover:gap-3"
          style={{ color: theme.primary }}
        >
          <span>Read More</span>
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </motion.article>
  );
}