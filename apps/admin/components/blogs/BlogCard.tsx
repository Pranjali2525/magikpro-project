"use client";

import { Blog } from "@/types/blog.types";
import { useState } from "react";
import ConfirmDialog from "@/components/common/ConfirmDialog";

interface BlogCardProps {
  blog: Blog;
  onEdit: (blog: Blog) => void;
  onDelete: (id: string) => void;
  onView: (blog: Blog) => void;
}

export default function BlogCard({ blog, onEdit, onDelete, onView }: BlogCardProps) {
  const primaryImage = blog.featuredImages?.[0] || blog.featuredImage;

  const [deleteConfirm, setDeleteConfirm] = useState<{
    isOpen: boolean;
    blogId: string;
    blogTitle: string;
  }>({
    isOpen: false,
    blogId: '',
    blogTitle: ''
  });
  
  // const handleDelete = () => {
  //   if (confirm(`Are you sure you want to delete "${blog.title}"?`)) {
  //     onDelete(blog._id);
  //   }
  // };

  const handleDeleteClick = () => {
    setDeleteConfirm({
      isOpen: true,
      blogId: blog._id,
      blogTitle: blog.title
    });
  };

  const handleConfirmDelete = () => {
    onDelete(deleteConfirm.blogId);
    setDeleteConfirm({ isOpen: false, blogId: '', blogTitle: '' });
  };

  const handleCancelDelete = () => {
    setDeleteConfirm({ isOpen: false, blogId: '', blogTitle: '' });
  };

  // Format date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  // Strip HTML tags for preview
  const getPlainTextPreview = (html: string, maxLength: number = 120) => {
    const plainText = html.replace(/<[^>]*>/g, '');
    return plainText.length > maxLength 
      ? plainText.substring(0, maxLength) + '...' 
      : plainText;
  };

  return (
    <>
    <div className="bg-white rounded-lg shadow overflow-hidden hover:shadow-lg transition group">
      {/* Featured Image */}
      <div 
        className="h-48 bg-gray-100 cursor-pointer overflow-hidden"
        onClick={() => onView(blog)}
      >
        {primaryImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={primaryImage}
            alt={blog.title}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-linear-to-br from-blue-50 to-gray-100">
            <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9.5a2 2 0 00-2-2h-2" />
            </svg>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Brand Badge */}
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-1">
            {blog.brandId?.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img 
                src={blog.brandId.logo} 
                alt={blog.brandId.name}
                className="w-4 h-4 rounded-full"
              />
            ) : (
              <div className="w-4 h-4 rounded-full bg-blue-100 flex items-center justify-center text-[10px] font-bold text-blue-600">
                {blog.brandId?.name?.charAt(0)}
              </div>
            )}
            <span className="text-xs text-gray-500">{blog.brandId?.name}</span>
          </div>
          <span className="text-xs text-gray-400">{formatDate(blog.createdAt)}</span>
        </div>

        {/* Title */}
        <h3 
          className="font-semibold text-lg mb-2 line-clamp-2 cursor-pointer hover:text-blue-600"
          onClick={() => onView(blog)}
        >
          {blog.title}
        </h3>

        {/* Preview */}
        <p className="text-sm text-gray-600 mb-4 line-clamp-3">
          {getPlainTextPreview(blog.content)}
        </p>

        {/* Actions */}
        <div className="flex items-center justify-end space-x-2 pt-2 border-t">
          <button
            onClick={() => onView(blog)}
            className="p-1.5 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded"
            title="View"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </button>
          <button
            onClick={() => onEdit(blog)}
            className="p-1.5 text-indigo-600 hover:text-indigo-800 hover:bg-indigo-50 rounded"
            title="Edit"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
          <button
            onClick={handleDeleteClick}
            className="p-1.5 text-red-600 hover:text-red-800 hover:bg-red-50 rounded"
            title="Delete"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <ConfirmDialog
        isOpen={deleteConfirm.isOpen}
        title="Delete Blog"
        message={`Are you sure you want to delete "${deleteConfirm.blogTitle}"?`}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </>
  );
}