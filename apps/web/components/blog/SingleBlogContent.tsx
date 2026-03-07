'use client';

import { Blog } from '../../types/blog';
import { motion } from 'framer-motion';
import { Facebook, Linkedin, Twitter } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';

interface SingleBlogContentProps {
  blog: Blog;
}

const hasHtmlTags = (value: string): boolean => /<\/?[a-z][\s\S]*>/i.test(value);

export default function SingleBlogContent({ blog }: SingleBlogContentProps) {
  const [currentUrl, setCurrentUrl] = useState('');

  useEffect(() => {
    setCurrentUrl(window.location.href);
  }, []);

  const shareLinks = useMemo(() => {
    const encodedUrl = encodeURIComponent(currentUrl);
    const encodedTitle = encodeURIComponent(blog.title);

    return {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    };
  }, [blog.title, currentUrl]);

  const isHtmlContent = hasHtmlTags(blog.content || '');
  const normalizedPlainText = (blog.content || '').replace(/\r\n/g, '\n');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
    >
      {isHtmlContent ? (
        <div
          className="prose prose-lg max-w-none text-gray-700 prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-gray-900 prose-h1:mb-5 prose-h1:mt-10 prose-h1:text-4xl prose-h2:mb-4 prose-h2:mt-10 prose-h2:text-3xl prose-h3:mb-3 prose-h3:mt-8 prose-h3:text-2xl prose-h4:mb-2 prose-h4:mt-6 prose-h4:text-xl prose-p:my-4 prose-p:leading-8 prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline prose-ul:my-5 prose-ol:my-5 prose-li:my-1.5 prose-blockquote:my-7 prose-blockquote:border-l-4 prose-blockquote:border-blue-300 prose-blockquote:bg-blue-50/60 prose-blockquote:py-3 prose-blockquote:pr-4 prose-blockquote:text-gray-700 prose-img:my-8 prose-img:rounded-xl prose-img:shadow-md"
          dangerouslySetInnerHTML={{ __html: blog.content }}
        />
      ) : (
        <div className="whitespace-pre-wrap text-lg leading-8 text-gray-700">
          {normalizedPlainText}
        </div>
      )}

      <div className="mt-10 border-t border-gray-200 pt-6">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-500">Share this article</p>
        <div className="flex flex-wrap items-center gap-2">
          <a
            href={shareLinks.facebook}
            target="_blank"
            rel="noreferrer"
            aria-label="Share on Facebook"
            className="inline-flex items-center gap-2 rounded-full border border-gray-200 px-4 py-2 text-sm text-gray-700 transition hover:-translate-y-0.5 hover:bg-gray-50"
          >
            <Facebook size={16} /> Facebook
          </a>
          <a
            href={shareLinks.twitter}
            target="_blank"
            rel="noreferrer"
            aria-label="Share on Twitter"
            className="inline-flex items-center gap-2 rounded-full border border-gray-200 px-4 py-2 text-sm text-gray-700 transition hover:-translate-y-0.5 hover:bg-gray-50"
          >
            <Twitter size={16} /> Twitter
          </a>
          <a
            href={shareLinks.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="Share on LinkedIn"
            className="inline-flex items-center gap-2 rounded-full border border-gray-200 px-4 py-2 text-sm text-gray-700 transition hover:-translate-y-0.5 hover:bg-gray-50"
          >
            <Linkedin size={16} /> LinkedIn
          </a>
        </div>
      </div>
    </motion.div>
  );
}