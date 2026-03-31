import { headers } from 'next/headers';
import { getTheme } from '../../../lib/getTheme';
import { blogApi } from '../../../lib/api/blog';
import BlogClient from './BlogClient';

export default async function BlogsPage() {
  const headerList = await headers();
  const brand = headerList.get('x-brand') || 'magikpro';
  const theme = getTheme(brand);

  // Fetch initial blogs on server
  try {
    const initialData = await blogApi.getBlogs(brand, 1, 9);
    
    return (
      <BlogClient 
        initialBlogs={initialData.data?.blogs || []} 
        initialPagination={initialData.data?.pagination || { page: 1, limit: 9, total: 0, pages: 1 }}
        theme={theme}
        brand={brand}
      />
    );
  } catch (error) {
    console.error('Failed to load blogs:', error);
    return (
      <div className="min-h-screen bg-white pt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Blog</h1>
            <p className="text-gray-600">
              Failed to load blogs. Please try again later.
            </p>
          </div>
        </div>
      </div>
    );
  }
}