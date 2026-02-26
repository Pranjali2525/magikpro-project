'use client';

import { BlogPreview } from '../../types/blog';
import BlogCard from './BlogCard';
import BlogSkeleton from './BlogSkeleton';

interface BlogGridProps {
  blogs: BlogPreview[];
  isLoading: boolean;
  theme: any;
}

export default function BlogGrid({ blogs, isLoading, theme }: BlogGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[...Array(6)].map((_, i) => (
          <BlogSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (blogs.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-4">📝</div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">No Blogs Yet</h3>
        <p className="text-gray-600">
          Check back later for interesting articles and updates.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {blogs.map((blog, index) => (
        <BlogCard key={blog.id} blog={blog} index={index} theme={theme} />
      ))}
    </div>
  );
}