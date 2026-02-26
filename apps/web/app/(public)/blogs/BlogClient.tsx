'use client';

import { useState } from 'react';
import { BlogPreview, Pagination } from '../../../types/blog';
import { blogApi } from '../../../lib/api/blog';
import BlogHero from '../../../components/blog/BlogHero';
import BlogGrid from '../../../components/blog/BlogGrid';
import BlogPagination from '../../../components/blog/BlogPagination';

interface BlogClientProps {
  initialBlogs: BlogPreview[];
  initialPagination: Pagination;
  theme: any;
  brand: string;
}

export default function BlogClient({ 
  initialBlogs, 
  initialPagination, 
  theme,
  brand 
}: BlogClientProps) {
  const [blogs, setBlogs] = useState(initialBlogs);
  const [pagination, setPagination] = useState(initialPagination);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handlePageChange = async (page: number) => {
    setIsLoading(true);
    try {
      const response = await blogApi.getBlogs(brand, page, pagination.limit);
      if (response.data) {
        setBlogs(response.data.blogs);
        setPagination(response.data.pagination);
      }
    } catch (error) {
      console.error('Failed to fetch blogs:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    // Implement search logic here
  };

  // Filter blogs based on search
  const filteredBlogs = searchQuery
    ? blogs.filter(blog => 
        blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        blog.content.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : blogs;

  return (
    <div className="min-h-screen bg-white">
      <BlogHero theme={theme} onSearch={handleSearch} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <BlogGrid blogs={filteredBlogs} isLoading={isLoading} theme={theme} />
        
        {pagination.pages > 1 && (
          <BlogPagination
            currentPage={pagination.page}
            totalPages={pagination.pages}
            onPageChange={handlePageChange}
            theme={theme}
          />
        )}
      </div>
    </div>
  );
}