import { Request, Response } from "express";
import Blog from "../models/BlogModel";
import Brand from "../models/BrandModel";
import mongoose from "mongoose";

// Helper function to ensure string parameter
const getStringParam = (param: string | string[] | undefined): string => {
  if (!param) return "";
  return Array.isArray(param) ? param[0] : param;
};

const getUploadedFileUrl = (req: Request): string | null => {
  const file = (req as Request & { file?: Express.Multer.File }).file;
  if (!file) return null;
  const baseUrl = `${req.protocol}://${req.get("host")}`;
  return `${baseUrl}/uploads/${file.filename}`;
};

export const createBlog = async (req: Request, res: Response) => {
  try {
    const { brandId, title, content, featuredImage, seo } = req.body;

    // Validate required fields
    if (!brandId || !title || !content) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields: brandId, title, content"
      });
    }

    // Validate brandId format
    if (!mongoose.Types.ObjectId.isValid(brandId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid brand ID format"
      });
    }

    // Check if brand exists
    const brand = await Brand.findById(brandId);
    if (!brand) {
      return res.status(400).json({
        success: false,
        message: "Brand not found"
      });
    }

    // Create slug from title
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    // Check if blog with same slug exists
    const existingBlog = await Blog.findOne({ slug });
    if (existingBlog) {
      return res.status(400).json({
        success: false,
        message: "Blog with similar title already exists"
      });
    }

    // Handle uploaded image
    const uploadedImageUrl = getUploadedFileUrl(req);
    const finalFeaturedImage = uploadedImageUrl || featuredImage || "";

    // Parse featuredImages if it's a JSON string (from FormData)
    let parsedFeaturedImages: string[] = [];
    if (uploadedImageUrl) {
      parsedFeaturedImages = [uploadedImageUrl];
    } else if (req.body.featuredImages) {
      try {
        parsedFeaturedImages = JSON.parse(req.body.featuredImages);
      } catch {
        parsedFeaturedImages = featuredImage ? [featuredImage] : [];
      }
    }

    // Parse SEO from FormData bracket-notation fields
    const finalSeo = (req.body['seo[title]'] !== undefined)
      ? { title: req.body['seo[title]'] || "", description: req.body['seo[description]'] || "" }
      : (seo || { title: "", description: "" });

    // Create blog
    const blog = await Blog.create({
      brandId,
      title,
      slug,
      content,
      featuredImage: finalFeaturedImage,
      featuredImages: parsedFeaturedImages,
      seo: finalSeo
    });

    // Populate brand info
    await blog.populate("brandId", "name slug logo");

    res.status(201).json({
      success: true,
      message: "Blog created successfully",
      blog
    });

  } catch (error: any) {
    console.error("Create blog error:", error);
    
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Blog with this title already exists"
      });
    }

    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const getBlogs = async (req: Request, res: Response) => {
  try {
    const brandId = getStringParam(req.query.brandId as any);
    const search = getStringParam(req.query.search as any);
    const page = parseInt(getStringParam(req.query.page as any) || "1");
    const limit = parseInt(getStringParam(req.query.limit as any) || "10");

    // Build filter
    const filter: any = {};
    
    if (brandId && mongoose.Types.ObjectId.isValid(brandId)) {
      filter.brandId = brandId;
    }
    
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { content: { $regex: search, $options: "i" } }
      ];
    }

    // Pagination
    const skip = (page - 1) * limit;

    // Get blogs
    const blogs = await Blog.find(filter)
      .populate("brandId", "name slug logo")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    // Get total count
    const total = await Blog.countDocuments(filter);

    res.status(200).json({
      success: true,
      blogs,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });

  } catch (error) {
    console.error("Get blogs error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const getBlogsByBrand = async (req: Request, res: Response) => {
  try {
    const { brandId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(brandId as any)) {
      return res.status(400).json({
        success: false,
        message: "Invalid brand ID"
      });
    }

    // Check if brand exists
    const brand = await Brand.findById(brandId);
    if (!brand) {
      return res.status(404).json({
        success: false,
        message: "Brand not found"
      });
    }

    const blogs = await Blog.find({ brandId })
      .populate("brandId", "name slug logo")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      brand: {
        id: brand._id,
        name: brand.name,
        slug: brand.slug,
        logo: brand.logo
      },
      blogs
    });

  } catch (error) {
    console.error("Get blogs by brand error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const getBlogById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id as any)) {
      return res.status(400).json({
        success: false,
        message: "Invalid blog ID"
      });
    }

    const blog = await Blog.findById(id)
      .populate("brandId", "name slug logo email");

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found"
      });
    }

    res.status(200).json({
      success: true,
      blog
    });

  } catch (error) {
    console.error("Get blog by ID error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const getBlogBySlug = async (req: Request, res: Response) => {
  try {
    const { slug } = req.params;

    const blog = await Blog.findOne({ slug })
      .populate("brandId", "name slug logo");

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found"
      });
    }

    res.status(200).json({
      success: true,
      blog
    });

  } catch (error) {
    console.error("Get blog by slug error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const updateBlog = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updates = { ...req.body };

    // Handle uploaded image
    const uploadedImageUrl = getUploadedFileUrl(req);
    if (uploadedImageUrl) {
      updates.featuredImage = uploadedImageUrl;
      updates.featuredImages = [uploadedImageUrl];
    }

    if (!mongoose.Types.ObjectId.isValid(id as any)) {
      return res.status(400).json({
        success: false,
        message: "Invalid blog ID"
      });
    }

    // If brandId is being updated, verify brand exists
    if (updates.brandId) {
      if (!mongoose.Types.ObjectId.isValid(updates.brandId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid brand ID format"
        });
      }

      const brand = await Brand.findById(updates.brandId);
      if (!brand) {
        return res.status(400).json({
          success: false,
          message: "Brand not found"
        });
      }
    }

    // If title is being updated, update slug too
    if (updates.title) {
      updates.slug = updates.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
    }

    const blog = await Blog.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true }
    ).populate("brandId", "name slug logo");

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Blog updated successfully",
      blog
    });

  } catch (error: any) {
    console.error("Update blog error:", error);
    
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Blog with this title already exists"
      });
    }

    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const deleteBlog = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id as any)) {
      return res.status(400).json({
        success: false,
        message: "Invalid blog ID"
      });
    }

    const blog = await Blog.findByIdAndDelete(id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Blog deleted successfully"
    });

  } catch (error) {
    console.error("Delete blog error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};