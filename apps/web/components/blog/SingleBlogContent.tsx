'use client';

import { Blog } from '../../types/blog';
import { motion } from 'framer-motion';

interface SingleBlogContentProps {
  blog: Blog;
}

export default function SingleBlogContent({ blog }: SingleBlogContentProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
    >
      <div 
        className="prose prose-lg prose-headings:text-gray-900 prose-p:text-gray-600 prose-a:text-blue-600 max-w-none"
        dangerouslySetInnerHTML={{ __html: blog.content }}
      />
    </motion.div>
  );
}