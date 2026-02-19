import { Request, Response } from "express";
import mongoose from "mongoose";
import Category from "../models/categoryModel";


export const createCategory = async (req: Request, res: Response) => {
  try {
    const { brandId, name } = req.body;

    // Validate required fields
    if (!brandId || !name) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields: brandId, name"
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
    const Brand = mongoose.models.Brand;
    if (Brand) {
      const brand = await Brand.findById(brandId);
      if (!brand) {
        return res.status(400).json({
          success: false,
          message: "Brand not found"
        });
      }
    }

    // Check if category already exists for this brand
    const existingCategory = await Category.findOne({ brandId, name });
    if (existingCategory) {
      return res.status(400).json({
        success: false,
        message: "Category already exists for this brand"
      });
    }

    // Create category
    const category = await Category.create({
      brandId,
      name
    });

    res.status(201).json({
      success: true,
      message: "Category created successfully",
      category
    });

  } catch (error) {
    console.error("Create category error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const getCategories = async (req: Request, res: Response) => {
  try {
    const { brandId } = req.query;

    const filter: any = {};
    if (brandId) {
      if (!mongoose.Types.ObjectId.isValid(brandId as string)) {
        return res.status(400).json({
          success: false,
          message: "Invalid brand ID format"
        });
      }
      filter.brandId = brandId;
    }

    const categories = await Category.find(filter)
      .populate("brandId", "name slug")
      .sort({ name: 1 });

    res.status(200).json({
      success: true,
      categories
    });
  } catch (error) {
    console.error("Get categories error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const getCategoryById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id as string)) {
      return res.status(400).json({
        success: false,
        message: "Invalid category ID"
      });
    }

    const category = await Category.findById(id)
      .populate("brandId", "name slug");

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found"
      });
    }

    res.status(200).json({
      success: true,
      category
    });
  } catch (error) {
    console.error("Get category by ID error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const updateCategory = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id as string)) {
      return res.status(400).json({
        success: false,
        message: "Invalid category ID"
      });
    }

    const category = await Category.findByIdAndUpdate(
      id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Category updated successfully",
      category
    });
  } catch (error) {
    console.error("Update category error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const deleteCategory = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id as string)) {
      return res.status(400).json({
        success: false,
        message: "Invalid category ID"
      });
    }

    const category = await Category.findByIdAndDelete(id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Category deleted successfully"
    });
  } catch (error) {
    console.error("Delete category error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};