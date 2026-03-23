"use client";

import { Blog } from "@/types/blog.types";
import { motion } from "framer-motion";
import { X, Calendar, Globe, Clock, Tag } from "lucide-react";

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
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="relative bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-hidden flex flex-col"
        >
          {/* Header */}
          <div className="relative bg-linear-to-r from-blue-600 to-indigo-600 p-6 sm:p-8 shrink-0">
            <div className="flex items-start justify-between relative z-10">
              <div className="text-white flex-1 mr-4">
                <div className="flex items-center gap-2 mb-3">
                  {blog.brandId?.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={blog.brandId.logo} alt={blog.brandId.name} className="w-6 h-6 rounded-full ring-2 ring-white/20 object-cover" />
                  ) : (
                    <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold">{blog.brandId?.name?.charAt(0)}</div>
                  )}
                  <span className="text-xs font-bold uppercase tracking-wider bg-white/10 px-2 py-0.5 rounded-full border border-white/10">{blog.brandId?.name}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold leading-tight">{blog.title}</h2>
                <div className="flex items-center gap-4 mt-3 text-blue-100 text-sm font-medium">
                  <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> Published {formatDate(blog.createdAt)}</span>
                  <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> Updated {formatDate(blog.updatedAt)}</span>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors backdrop-blur-md shrink-0"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            {/* Decorative background circle */}
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6 sm:p-8 scrollbar-thin scrollbar-thumb-slate-200 dark:scrollbar-thumb-slate-800">
            {/* Featured Image */}
            {primaryImage && (
              <div className="mb-8 rounded-xl overflow-hidden shadow-lg border border-slate-100 dark:border-slate-800">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={primaryImage}
                  alt={blog.title}
                  className="w-full max-h-[400px] object-cover"
                />
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2">
                <div className="prose prose-slate dark:prose-invert max-w-none">
                  <div dangerouslySetInnerHTML={{ __html: blog.content }} />
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* SEO Card */}
                <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700/50 p-5">
                  <h3 className="text-sm font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
                    <Globe className="w-4 h-4 text-green-500" />
                    SEO Metadata
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">SEO Title</label>
                      <p className="text-sm text-slate-700 dark:text-slate-300 font-medium">{blog.seo?.title || "Not set"}</p>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Description</label>
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{blog.seo?.description || "Not set"}</p>
                    </div>
                  </div>
                </div>

                {/* Additional Info */}
                <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 p-5 shadow-sm">
                  <h3 className="text-sm font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
                    <Tag className="w-4 h-4 text-blue-500" />
                    Details
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Slug</label>
                      <code className="text-xs bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded text-slate-600 dark:text-slate-300 block w-full truncate border border-slate-200 dark:border-slate-700">
                        {blog.slug}
                      </code>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">ID</label>
                      <code className="text-xs text-slate-400 font-mono">
                        {blog._id}
                      </code>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md flex justify-end sticky bottom-0 z-10">
            <button
              onClick={onClose}
              className="px-6 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-600 dark:text-slate-300 font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              Close
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}