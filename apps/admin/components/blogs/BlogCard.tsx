"use client";

import { Blog } from "@/types/blog.types";
import { useState } from "react";
import ConfirmDialog from "@/components/common/ConfirmDialog";
import { motion } from "framer-motion";
import { Edit2, Trash2, Calendar, ImageOff, ExternalLink } from "lucide-react";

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
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3 }}
      className="group bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
    >
      {/* Featured Image */}
      <div 
        className="relative h-48 sm:h-56 bg-slate-100 dark:bg-slate-800 cursor-pointer overflow-hidden"
        onClick={() => onView(blog)}
      >
        {primaryImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={primaryImage}
            alt={blog.title}
            className="w-full h-full object-cover group-hover:scale-110 transition duration-700 ease-out"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-800 text-slate-300 dark:text-slate-600 gap-2">
            <ImageOff className="w-10 h-10" />
            <span className="text-xs font-semibold uppercase tracking-wider">No Cover Image</span>
          </div>
        )}
        
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Date Badge */}
        <div className="absolute top-3 right-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-2.5 py-1 rounded-lg text-xs font-bold text-slate-700 dark:text-slate-300 shadow-xs flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            {formatDate(blog.createdAt)}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        {/* Brand */}
        <div className="flex items-center gap-2 mb-3">
            {blog.brandId?.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img 
                src={blog.brandId.logo} 
                alt={blog.brandId.name}
                className="w-5 h-5 rounded-full object-cover ring-1 ring-slate-100 dark:ring-slate-700"
              />
            ) : (
              <div className="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-[10px] font-bold text-blue-600 dark:text-blue-400">
                {blog.brandId?.name?.charAt(0)}
              </div>
            )}
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">{blog.brandId?.name}</span>
        </div>

        {/* Title */}
        <h3 
          className="font-bold text-lg text-slate-900 dark:text-white mb-2 line-clamp-2 leading-tight cursor-pointer hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          onClick={() => onView(blog)}
          title={blog.title}
        >
          {blog.title}
        </h3>

        {/* Preview */}
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 line-clamp-3 leading-relaxed flex-1">
          {getPlainTextPreview(blog.content)}
        </p>

        {/* Actions Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800 mt-auto">
          <button
            onClick={() => onView(blog)}
            className="text-xs font-semibold text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 flex items-center gap-1 transition-colors group/btn"
          >
            Read More <ExternalLink className="w-3 h-3 group-hover/btn:translate-x-0.5 transition-transform" />
          </button>

          <div className="flex items-center gap-1">
          <button
                onClick={(e) => { e.stopPropagation(); onEdit(blog); }}
                className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:text-indigo-400 dark:hover:bg-indigo-900/20 rounded-lg transition-all"
                title="Edit"
            >
                <Edit2 className="w-4 h-4" />
            </button>
            <button
                onClick={(e) => { e.stopPropagation(); handleDeleteClick(); }}
                className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:text-red-400 dark:hover:bg-red-900/20 rounded-lg transition-all"
                title="Delete"
            >
                <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>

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