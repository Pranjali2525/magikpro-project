// backend/src/controllers/admin/settings.controller.ts
import { Request, Response } from "express";
import SiteSettings from "../models/SiteSettingsModel";
import mongoose from "mongoose";

// @desc    Get site settings for a brand
// @route   GET /api/admin/settings/:brandId
// @access  Private/Admin
export const getSiteSettings = async (req: Request, res: Response) => {
  try {
    const { brandId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(brandId as any)) {
      return res.status(400).json({
        success: false,
        message: "Invalid brand ID"
      });
    }

    let settings = await SiteSettings.findOne({ brandId });

    // Create default settings if not exists
    if (!settings) {
      settings = await SiteSettings.create({
        brandId,
        freeShippingEnabled: false,
        freeShippingMinAmount: 500,
        taxEnabled: true,
        taxRate: 5,
        currency: "INR",
        currencySymbol: "₹",
        updatedBy: (req as any).user?._id
      });
    }

    res.status(200).json({
      success: true,
      settings
    });

  } catch (error) {
    console.error("Get settings error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

// @desc    Update site settings
// @route   PUT /api/admin/settings/:brandId
// @access  Private/Admin
export const updateSiteSettings = async (req: Request, res: Response) => {
  try {
    const { brandId } = req.params;
    const updates = req.body;

    if (!mongoose.Types.ObjectId.isValid(brandId as any)) {
      return res.status(400).json({
        success: false,
        message: "Invalid brand ID"
      });
    }

    updates.updatedBy = (req as any).user?._id;

    const settings = await SiteSettings.findOneAndUpdate(
      { brandId },
      updates,
      { new: true, upsert: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: "Settings updated successfully",
      settings
    });

  } catch (error) {
    console.error("Update settings error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};