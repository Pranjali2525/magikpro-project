import { Request, Response } from 'express';
import Blog from '../models/BlogModel';
import Brand from '../models/BrandModel';

interface BlogRequest extends Request {
  brand?: {
    id: string;
    slug: string;
    name: string;
  };
}

// ==================== GET ALL BLOGS (BRAND SPECIFIC) ====================
export const getAllBlogs = async (req: BlogRequest, res: Response) => {
  try {
    const brandSlug = req.brand?.slug || req.headers['x-brand'] as string;
    
    if (!brandSlug) {
      return res.status(400).json({
        status: 'error',
        message: 'Brand is required'
      });
    }

    // Find brand to get brandId
    const brand = await Brand.findOne({ slug: brandSlug });
    
    if (!brand) {
      return res.status(404).json({
        status: 'error',
        message: 'Brand not found'
      });
    }

    // Pagination parameters
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const skip = (page - 1) * limit;

    // Get blogs for this brand
    const blogs = await Blog.find({ brandId: brand._id })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .select('-__v'); // Exclude version key

    // Get total count for pagination
    const total = await Blog.countDocuments({ brandId: brand._id });

    return res.status(200).json({
      status: 'success',
      data: {
        blogs: blogs.map(blog => ({
          id: blog._id,
          title: blog.title,
          slug: blog.slug,
          content: blog.content.substring(0, 200) + '...', // Preview
          featuredImage: blog.featuredImage,
          featuredImages: blog.featuredImages || (blog.featuredImage ? [blog.featuredImage] : []),
          seo: blog.seo,
          createdAt: blog.createdAt,
          updatedAt: blog.updatedAt
        })),
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit)
        }
      }
    });

  } catch (error) {
    console.error('Get all blogs error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to fetch blogs'
    });
  }
};

// ==================== GET SINGLE BLOG BY SLUG ====================
export const getBlogBySlug = async (req: BlogRequest, res: Response) => {
  try {
    const brandSlug = req.brand?.slug || req.headers['x-brand'] as string;
    const { slug } = req.params;

    if (!brandSlug) {
      return res.status(400).json({
        status: 'error',
        message: 'Brand is required'
      });
    }

    if (!slug) {
      return res.status(400).json({
        status: 'error',
        message: 'Blog slug is required'
      });
    }

    // Find brand to get brandId
    const brand = await Brand.findOne({ slug: brandSlug });
    
    if (!brand) {
      return res.status(404).json({
        status: 'error',
        message: 'Brand not found'
      });
    }

    // Find blog by slug and brand
    const blog = await Blog.findOne({ 
      slug: slug,
      brandId: brand._id 
    }).select('-__v');

    if (!blog) {
      return res.status(404).json({
        status: 'error',
        message: 'Blog not found'
      });
    }

    // Get related blogs (same brand, exclude current)
    const relatedBlogs = await Blog.find({ 
      brandId: brand._id,
      _id: { $ne: blog._id }
    })
      .sort({ createdAt: -1 })
      .limit(3)
      .select('title slug featuredImage featuredImages createdAt');

    return res.status(200).json({
      status: 'success',
      data: {
        blog: {
          id: blog._id,
          title: blog.title,
          slug: blog.slug,
          content: blog.content,
          featuredImage: blog.featuredImage,
          featuredImages: blog.featuredImages || (blog.featuredImage ? [blog.featuredImage] : []),
          seo: blog.seo,
          createdAt: blog.createdAt,
          updatedAt: blog.updatedAt
        },
        relatedBlogs: relatedBlogs.map(b => ({
          id: b._id,
          title: b.title,
          slug: b.slug,
          featuredImage: b.featuredImage,
          featuredImages: b.featuredImages || (b.featuredImage ? [b.featuredImage] : []),
          createdAt: b.createdAt
        }))
      }
    });

  } catch (error) {
    console.error('Get blog by slug error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to fetch blog'
    });
  }
};
