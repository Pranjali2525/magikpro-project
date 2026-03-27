"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { blogService } from "@/services/blog.service";
import { brandService } from "@/services/brand.service";
import { Blog } from "@/types/blog.types";
import { Brand } from "@/types/brand.types";

interface BlogContextType {
  blogs: Blog[];
  brands: Brand[];
  magikproBlogs: Blog[];
  nutrinativeBlogs: Blog[];
  selectedBrand: Brand | null;
  loading: boolean;
  error: string | null;
  fetchBlogs: (brandId?: string) => Promise<void>;
  fetchBrands: () => Promise<void>;
  setSelectedBrand: (brand: Brand | null) => void;
  createBlog: (blogData: any) => Promise<boolean>;
  updateBlog: (id: string, blogData: any) => Promise<boolean>;
  deleteBlog: (id: string) => Promise<boolean>;
  getBlog: (id: string) => Blog | undefined;
}

const BlogContext = createContext<BlogContextType | undefined>(undefined);

export function BlogProvider({ children }: { children: React.ReactNode }) {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [selectedBrand, setSelectedBrand] = useState<Brand | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchBrands();
  }, []);

  useEffect(() => {
    if (selectedBrand) {
      fetchBlogs(selectedBrand._id);
    }
  }, [selectedBrand]);

  const fetchBrands = async () => {
    try {
      const response = await brandService.getBrands();
      if (response.success) {
        setBrands(response.brands);
        // Auto-select first brand
        if (response.brands.length > 0 && !selectedBrand) {
          setSelectedBrand(response.brands[0]);
        }
      }
    } catch (error) {
      console.error("Error fetching brands:", error);
    }
  };

  const fetchBlogs = async (brandId?: string) => {
    setLoading(true);
    try {
      const response = await blogService.getBlogsByBrand(brandId || "");
      if (response.success) {
        setBlogs(response.blogs);
      } else {
        setError(response.message || "Failed to fetch blogs");
      }
    } catch (error) {
      setError("Error fetching blogs");
      console.error("Error fetching blogs:", error);
    } finally {
      setLoading(false);
    }
  };

  // Filter blogs by brand
  const magikproBlogs = blogs.filter(
    blog => blog.brandId?.name === "MagikPro" || blog.brandId?.slug === "magikpro"
  );

  const nutrinativeBlogs = blogs.filter(
    blog => blog.brandId?.name === "Nutrinative" || blog.brandId?.slug === "nutrinative"
  );

  const createBlog = async (blogData: any): Promise<boolean> => {
    setLoading(true);
    try {
      const payload = blogService.buildPayload(blogData);
      const response = await blogService.createBlog(payload);
      if (response.success) {
        if (selectedBrand) {
          await fetchBlogs(selectedBrand._id);
        }
        return true;
      } else {
        setError(response.message || "Failed to create blog");
        return false;
      }
    } catch (error) {
      setError("Error creating blog");
      console.error("Error creating blog:", error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const updateBlog = async (id: string, blogData: any): Promise<boolean> => {
    setLoading(true);
    try {
      const payload = blogService.buildPayload(blogData);
      const response = await blogService.updateBlog(id, payload);
      if (response.success) {
        if (selectedBrand) {
          await fetchBlogs(selectedBrand._id);
        }
        return true;
      } else {
        setError(response.message || "Failed to update blog");
        return false;
      }
    } catch (error) {
      setError("Error updating blog");
      console.error("Error updating blog:", error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const deleteBlog = async (id: string): Promise<boolean> => {
    setLoading(true);
    try {
      const response = await blogService.deleteBlog(id);
      if (response.success) {
        if (selectedBrand) {
          await fetchBlogs(selectedBrand._id);
        }
        return true;
      } else {
        setError(response.message || "Failed to delete blog");
        return false;
      }
    } catch (error) {
      setError("Error deleting blog");
      console.error("Error deleting blog:", error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const getBlog = (id: string): Blog | undefined => {
    return blogs.find(blog => blog._id === id);
  };

  return (
    <BlogContext.Provider
      value={{
        blogs,
        brands,
        magikproBlogs,
        nutrinativeBlogs,
        selectedBrand,
        loading,
        error,
        fetchBlogs,
        fetchBrands,
        setSelectedBrand,
        createBlog,
        updateBlog,
        deleteBlog,
        getBlog
      }}
    >
      {children}
    </BlogContext.Provider>
  );
}

export function useBlogs() {
  const context = useContext(BlogContext);
  if (context === undefined) {
    throw new Error("useBlogs must be used within a BlogProvider");
  }
  return context;
}