// app/blogs/page.tsx
"use client";

import { useState } from "react";
import Layout from "@/layouts/Layout";
import ProtectedRoute from "@/components/ProtectedRoute";
import { BlogProvider, useBlogs } from "../../contexts/BlogContext";
import BlogTabs from "@/components/blogs/BlogTabs";
import BlogCard from "@/components/blogs/BlogCard";
import BlogModal from "@/components/blogs/BlogModal";
import BlogViewModal from "@/components/blogs/BlogViewModal";
import { Blog } from "@/types/blog.types";

function BlogsContent() {
  const { 
    brands, 
    selectedBrand, 
    setSelectedBrand,
    magikproBlogs,
    nutrinativeBlogs,
    loading,
    error,
    createBlog,
    updateBlog,
    deleteBlog
  } = useBlogs();

  const [modalOpen, setModalOpen] = useState(false);
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);
  const [modalMode, setModalMode] = useState<"create" | "edit">("create");
  const [defaultBrandId, setDefaultBrandId] = useState<string>("");

  // Get current blogs based on selected brand
  const currentBlogs = selectedBrand?.name === "MagikPro" || selectedBrand?.slug === "magikpro"
    ? magikproBlogs
    : nutrinativeBlogs;

  const handleAddBlog = () => {
    setSelectedBlog(null);
    setDefaultBrandId(selectedBrand?._id || "");
    setModalMode("create");
    setModalOpen(true);
  };

  const handleEditBlog = (blog: Blog) => {
    setSelectedBlog(blog);
    setDefaultBrandId(blog.brandId?._id || "");
    setModalMode("edit");
    setModalOpen(true);
  };

  const handleViewBlog = (blog: Blog) => {
    setSelectedBlog(blog);
    setViewModalOpen(true);
  };

  const handleDeleteBlog = async (id: string) => {
    await deleteBlog(id);
  };

  const handleSubmit = async (data: any) => {
    if (modalMode === "create") {
      return await createBlog(data);
    } else {
      if (selectedBlog) {
        return await updateBlog(selectedBlog._id, data);
      }
    }
    return false;
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-semibold text-gray-800">Blogs</h1>
            <p className="text-sm text-gray-600 mt-1">
              Manage blogs for MagikPro and Nutrinative
            </p>
          </div>
          
          {/* Add Blog Button */}
          <button
            onClick={handleAddBlog}
            disabled={!selectedBrand}
            className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <span>Add Blog</span>
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {/* Brand Tabs */}
        <BlogTabs 
          brands={brands}
          selectedBrand={selectedBrand}
          onSelectBrand={setSelectedBrand}
          loading={loading}
        />

        {/* Blogs Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-white rounded-lg shadow p-4 h-64 animate-pulse">
                <div className="h-32 bg-gray-200 rounded-lg mb-4"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        ) : currentBlogs.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg border">
            <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9.5a2 2 0 00-2-2h-2" />
            </svg>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No blogs found</h3>
            <p className="text-gray-600 mb-6">Get started by creating your first blog for {selectedBrand?.name}.</p>
            <button
              onClick={handleAddBlog}
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add First Blog
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentBlogs.map((blog) => (
              <BlogCard
                key={blog._id}
                blog={blog}
                onEdit={handleEditBlog}
                onDelete={handleDeleteBlog}
                onView={handleViewBlog}
              />
            ))}
          </div>
        )}
      </div>

      {/* Create/Edit Modal */}
      <BlogModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        blog={selectedBlog}
        brands={brands}
        mode={modalMode}
        defaultBrandId={defaultBrandId}
      />

      {/* View Modal */}
      <BlogViewModal
        isOpen={viewModalOpen}
        onClose={() => setViewModalOpen(false)}
        blog={selectedBlog}
      />
    </Layout>
  );
}

export default function BlogsPage() {
  return (
    <ProtectedRoute>
      <BlogProvider>
        <BlogsContent />
      </BlogProvider>
    </ProtectedRoute>
  );
}