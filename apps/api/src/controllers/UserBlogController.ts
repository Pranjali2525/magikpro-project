import Blog from "../models/BlogModel";
import { Request, Response } from "express";


// @desc Get all blogs
// @route GET
// @access Public
const getBlogsPublic = async (req: Request, res: Response) => {
    try {
        const brandId = req.query.brandId as string;

        if (!brandId) {
            return res.status(400).json({ success: false, message: "brandId is required" });
        }

        const blogs = await Blog.find({ brandId }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            blogs,
        })
    } catch (error) {
        console.log("Public Blog Error", error);
        res.status(500).json({
            message: "Failed to fetch blogs"
        });
    }
}

// @desc Get a blog by slug
// @route GET
// @access Public
const getBlogBySlugPublic = async (req: Request, res: Response) => {
    try {
        const brandId = req.query.brandId as string;
        if (!brandId) {
            return res.status(400).json({ success: false, message: "brandId is required" });
        }
        const { slug } = req.params
        const blog = await Blog.findOne({ brandId, slug });

        if (!blog) {
            return res.status(404).json({
                success: false,
                message: "Blog not found",
            });
        }

        res.status(200).json({
            success: true,
            blog,
        })
    } catch (error) {
        console.log("Public Blog Slug Error", error);
        res.status(500).json({
            message: "Failed to fetch blog by slug"
        })
    }
}

export {
    getBlogsPublic,
    getBlogBySlugPublic
}