// backend/src/controllers/admin/promo.controller.ts
import { Request, Response } from "express";
import PromoCode from "../models/PromoCodeModel";
import mongoose from "mongoose";

// Helper function
const getStringParam = (param: string | string[] | undefined): string => {
  if (!param) return "";
  return Array.isArray(param) ? param[0] : param;
};

// @desc    Get all promo codes
// @route   GET /api/admin/promos
// @access  Private/Admin
export const getPromoCodes = async (req: Request, res: Response) => {
  try {
    const brandId = getStringParam((req as any).query.brandId);
    const status = getStringParam((req as any).query.status);
    const search = getStringParam((req as any).query.search);
    const page = parseInt(getStringParam((req as any).query.page) || "1");
    const limit = parseInt(getStringParam((req as any).query.limit) || "10");

    const filter: any = {};

    if (brandId && mongoose.Types.ObjectId.isValid(brandId)) {
      filter.brandId = new mongoose.Types.ObjectId(brandId);
    }

    if (status) {
      filter.status = status;
    }

    if (search) {
      filter.$or = [
        { code: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } }
      ];
    }

    const skip = (page - 1) * limit;

    const promos = await PromoCode.find(filter)
      .populate("brandId", "name slug logo")
      .populate("createdBy", "name email")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await PromoCode.countDocuments(filter);

    // Auto-update expired promos
    await PromoCode.updateMany(
      { endDate: { $lt: new Date() }, status: "active" },
      { status: "expired" }
    );

    res.status(200).json({
      success: true,
      promos,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });

  } catch (error) {
    console.error("Get promos error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

// @desc    Get single promo code
// @route   GET /api/admin/promos/:id
// @access  Private/Admin
export const getPromoById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id as any)) {
      return res.status(400).json({
        success: false,
        message: "Invalid promo ID"
      });
    }

    const promo = await PromoCode.findById(id)
      .populate("brandId", "name slug logo")
      .populate("createdBy", "name email")
      .populate("applicableProducts", "name")
      .populate("applicableCategories", "name")
      .populate("excludeProducts", "name");

    if (!promo) {
      return res.status(404).json({
        success: false,
        message: "Promo code not found"
      });
    }

    res.status(200).json({
      success: true,
      promo
    });

  } catch (error) {
    console.error("Get promo error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

// @desc    Create promo code
// @route   POST /api/admin/promos
// @access  Private/Admin
export const createPromoCode = async (req: Request, res: Response) => {
  try {
    const {
      brandId,
      code,
      description,
      discountType,
      discountValue,
      minOrderValue,
      maxDiscountAmount,
      startDate,
      endDate,
      usageLimit,
      perUserLimit,
      applicableProducts,
      applicableCategories,
      excludeProducts,
      status
    } = req.body;

    // Validate required fields
    if (!brandId || !code || !discountType || !discountValue || !startDate || !endDate) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields"
      });
    }

    // Check if code already exists
    const existing = await PromoCode.findOne({ code: code.toUpperCase() });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: "Promo code already exists"
      });
    }

    const promo = await PromoCode.create({
      brandId,
      code: code.toUpperCase(),
      description,
      discountType,
      discountValue,
      minOrderValue: minOrderValue || 0,
      maxDiscountAmount,
      startDate,
      endDate,
      usageLimit,
      perUserLimit: perUserLimit || 1,
      applicableProducts: applicableProducts || [],
      applicableCategories: applicableCategories || [],
      excludeProducts: excludeProducts || [],
      status: status || "active",
      createdBy: (req as any).user?._id
    });

    res.status(201).json({
      success: true,
      message: "Promo code created successfully",
      promo
    });

  } catch (error) {
    console.error("Create promo error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

// @desc    Update promo code
// @route   PUT /api/admin/promos/:id
// @access  Private/Admin
export const updatePromoCode = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    if (!mongoose.Types.ObjectId.isValid(id as any)) {
      return res.status(400).json({
        success: false,
        message: "Invalid promo ID"
      });
    }

    // If code is being updated, check uniqueness
    if (updates.code) {
      const existing = await PromoCode.findOne({
        code: updates.code.toUpperCase(),
        _id: { $ne: id }
      });
      if (existing) {
        return res.status(400).json({
          success: false,
          message: "Promo code already exists"
        });
      }
      updates.code = updates.code.toUpperCase();
    }

    const promo = await PromoCode.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true }
    );

    if (!promo) {
      return res.status(404).json({
        success: false,
        message: "Promo code not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Promo code updated successfully",
      promo
    });

  } catch (error) {
    console.error("Update promo error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

// @desc    Delete promo code
// @route   DELETE /api/admin/promos/:id
// @access  Private/Admin (Super Admin only)
export const deletePromoCode = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id as any)) {
      return res.status(400).json({
        success: false,
        message: "Invalid promo ID"
      });
    }

    const promo = await PromoCode.findByIdAndDelete(id);

    if (!promo) {
      return res.status(404).json({
        success: false,
        message: "Promo code not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Promo code deleted successfully"
    });

  } catch (error) {
    console.error("Delete promo error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

// @desc    Toggle promo status
// @route   PUT /api/admin/promos/:id/toggle-status
// @access  Private/Admin
export const togglePromoStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id as any)) {
      return res.status(400).json({
        success: false,
        message: "Invalid promo ID"
      });
    }

    const promo = await PromoCode.findById(id);
    if (!promo) {
      return res.status(404).json({
        success: false,
        message: "Promo code not found"
      });
    }

    promo.status = promo.status === "active" ? "inactive" : "active";
    await promo.save();

    res.status(200).json({
      success: true,
      message: `Promo code ${promo.status === "active" ? "activated" : "deactivated"} successfully`,
      status: promo.status
    });

  } catch (error) {
    console.error("Toggle promo error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

// @desc    Validate promo code (public API for website)
// @route   POST /api/promos/validate
// @access  Public
export const validatePromoCode = async (req: Request, res: Response) => {
  try {
    const { code, brandId, cartTotal, userId } = req.body;

    if (!code || !brandId) {
      return res.status(400).json({
        success: false,
        message: "Code and brand ID are required"
      });
    }

    const promo = await PromoCode.findOne({
      code: code.toUpperCase(),
      brandId,
      status: "active",
      startDate: { $lte: new Date() },
      endDate: { $gte: new Date() }
    });

    if (!promo) {
      return res.status(404).json({
        success: false,
        message: "Invalid or expired promo code"
      });
    }

    // Check min order value
    if (promo.minOrderValue && cartTotal < promo.minOrderValue) {
      return res.status(400).json({
        success: false,
        message: `Minimum order value of ₹${promo.minOrderValue} required`
      });
    }

    // Check usage limit
    if (promo.usageLimit && promo.usedCount >= promo.usageLimit) {
      return res.status(400).json({
        success: false,
        message: "Promo code usage limit exceeded"
      });
    }

    // Calculate discount
    let discountAmount = 0;
    if (promo.discountType === "percentage") {
      discountAmount = (cartTotal * promo.discountValue) / 100;
      if (promo.maxDiscountAmount && discountAmount > promo.maxDiscountAmount) {
        discountAmount = promo.maxDiscountAmount;
      }
    } else {
      discountAmount = promo.discountValue;
    }

    res.status(200).json({
      success: true,
      message: "Promo code applied successfully",
      data: {
        code: promo.code,
        discountType: promo.discountType,
        discountValue: promo.discountValue,
        discountAmount,
        finalTotal: cartTotal - discountAmount
      }
    });

  } catch (error) {
    console.error("Validate promo error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};