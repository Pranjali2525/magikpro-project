import { Request, Response } from "express";
import mongoose from "mongoose";
import Brand from "../models/BrandModel";

export const createBrand = async (req: Request, res: Response) => {
  try {
    const {
      name,
      slug,
      domain,
      logo,
      primaryColor,
      secondaryColor,
      email,
      phone,
      address
    } = req.body;

    // Validate required fields
    if (!name || !slug || !domain) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields: name, slug, domain"
      });
    }

    // Check if brand with same slug exists
    const existingBrand = await Brand.findOne({ slug });
    if (existingBrand) {
      return res.status(400).json({
        success: false,
        message: "Brand with this slug already exists"
      });
    }

    // Create brand
    const brand = await Brand.create({
      name,
      slug,
      domain,
      logo,
      primaryColor,
      secondaryColor,
      email,
      phone,
      address
    });

    res.status(201).json({
      success: true,
      message: "Brand created successfully",
      brand
    });

  } catch (error) {
    console.error("Create brand error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const getBrands = async (req: Request, res: Response) => {
  try {
    const brands = await Brand.find().sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      brands
    });
  } catch (error) {
    console.error("Get brands error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};


export const getBrandById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id as string)) {
      return res.status(400).json({
        success: false,
        message: "Invalid brand ID"
      });
    }

    const brand = await Brand.findById(id);

    if (!brand) {
      return res.status(404).json({
        success: false,
        message: "Brand not found"
      });
    }

    res.status(200).json({
      success: true,
      brand
    });
  } catch (error) {
    console.error("Get brand by ID error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const updateBrand = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id as string)) {
      return res.status(400).json({
        success: false,
        message: "Invalid brand ID"
      });
    }

    const brand = await Brand.findByIdAndUpdate(
      id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!brand) {
      return res.status(404).json({
        success: false,
        message: "Brand not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Brand updated successfully",
      brand
    });
  } catch (error) {
    console.error("Update brand error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const deleteBrand = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id as string)) {
      return res.status(400).json({
        success: false,
        message: "Invalid brand ID"
      });
    }

    const brand = await Brand.findByIdAndDelete(id);

    if (!brand) {
      return res.status(404).json({
        success: false,
        message: "Brand not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Brand deleted successfully"
    });
  } catch (error) {
    console.error("Delete brand error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};