"use client";

import { Blog } from "@/types/blog.types";

interface BlogViewModalProps {
  isOpen: boolean;
  onClose: () => void;
  blog: Blog | null;
}

export default function BlogViewModal({ isOpen, onClose, blog }: BlogViewModalProps) {
  if (!isOpen || !blog) return null;
  const primaryImage = blog.featuredImages?.[0] || blog.featuredImage;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 bg-opacity-50 transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="sticky top-0 bg-white flex items-center justify-between p-4 border-b z-10">
            <h2 className="text-xl font-semibold text-gray-800">Blog Details</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Featured Image */}
            {primaryImage && (
              <div className="mb-6 rounded-lg overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={primaryImage}
                  alt={blog.title}
                  className="w-full max-h-96 object-cover"
                />
              </div>
            )}

            {/* Meta Info */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                {blog.brandId?.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img 
                    src={blog.brandId.logo} 
                    alt={blog.brandId.name}
                    className="w-6 h-6 rounded-full"
                  />
                ) : (
                  <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-xs font-bold text-blue-600">
                    {blog.brandId?.name?.charAt(0)}
                  </div>
                )}
                <span className="font-medium text-gray-700">{blog.brandId?.name}</span>
              </div>
              <div className="text-sm text-gray-500">
                Published: {formatDate(blog.createdAt)}
              </div>
            </div>

            {/* Title */}
            <h1 className="text-3xl font-bold text-gray-800 mb-4">{blog.title}</h1>

            {/* Content */}
            <div 
              className="prose max-w-none"
              dangerouslySetInnerHTML={{ __html: blog.content }}
            />

            {/* SEO Info */}
            {(blog.seo?.title || blog.seo?.description) && (
              <div className="mt-8 p-4 bg-gray-50 rounded-lg">
                <h3 className="font-medium text-gray-700 mb-2">SEO Information</h3>
                {blog.seo?.title && (
                  <p className="text-sm mb-1"><span className="font-medium">Title:</span> {blog.seo.title}</p>
                )}
                {blog.seo?.description && (
                  <p className="text-sm"><span className="font-medium">Description:</span> {blog.seo.description}</p>
                )}
              </div>
            )}

            {/* Footer Meta */}
            <div className="mt-6 pt-4 border-t text-sm text-gray-500">
              <p>Slug: {blog.slug}</p>
              <p>Last updated: {formatDate(blog.updatedAt)}</p>
            </div>
          </div>

          {/* Footer */}
          <div className="sticky bottom-0 bg-white flex justify-end p-4 border-t">
            <button
              onClick={onClose}
              className="px-4 py-2 border rounded-lg text-gray-700 hover:bg-gray-50 transition"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}