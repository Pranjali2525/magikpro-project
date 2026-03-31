// backend/src/controllers/admin/announcement.controller.ts
import { Request, Response } from "express";
import Announcement from "../models/AnnouncementModel";
import mongoose from "mongoose";

// @desc    Get all announcements
// @route   GET /api/admin/announcements
// @access  Private/Admin
export const getAnnouncements = async (req: Request, res: Response) => {
  try {
    const brandId = req.query.brandId as string;

    const filter: any = {};
    if (brandId && mongoose.Types.ObjectId.isValid(brandId)) {
      filter.brandId = new mongoose.Types.ObjectId(brandId);
    }

    const announcements = await Announcement.find(filter)
      .populate("brandId", "name slug logo")
      .populate("createdBy", "name email")
      .sort({ displayOrder: 1, createdAt: -1 });

    res.status(200).json({
      success: true,
      announcements
    });

  } catch (error) {
    console.error("Get announcements error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

// @desc    Create announcement
// @route   POST /api/admin/announcements
// @access  Private/Admin
export const createAnnouncement = async (req: Request, res: Response) => {
  try {
    const {
      brandId,
      message,
      link,
      backgroundColor,
      textColor,
      displayOrder,
      isActive,
      startDate,
      endDate,
      isMarquee
    } = req.body;

    if (!brandId || !message) {
      return res.status(400).json({
        success: false,
        message: "Brand ID and message are required"
      });
    }

    const announcement = await Announcement.create({
      brandId,
      message,
      link,
      backgroundColor: backgroundColor || "#3B82F6",
      textColor: textColor || "#FFFFFF",
      displayOrder: displayOrder || 0,
      isActive: isActive !== undefined ? isActive : true,
      startDate,
      endDate,
      isMarquee: isMarquee !== undefined ? isMarquee : true,
      createdBy: (req as any).user?._id
    });

    res.status(201).json({
      success: true,
      message: "Announcement created successfully",
      announcement
    });

  } catch (error) {
    console.error("Create announcement error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

// @desc    Update announcement
// @route   PUT /api/admin/announcements/:id
// @access  Private/Admin
export const updateAnnouncement = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id as any)) {
      return res.status(400).json({
        success: false,
        message: "Invalid announcement ID"
      });
    }

    const announcement = await Announcement.findByIdAndUpdate(
      id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!announcement) {
      return res.status(404).json({
        success: false,
        message: "Announcement not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Announcement updated successfully",
      announcement
    });

  } catch (error) {
    console.error("Update announcement error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

// @desc    Delete announcement
// @route   DELETE /api/admin/announcements/:id
// @access  Private/Admin
export const deleteAnnouncement = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id as any)) {
      return res.status(400).json({
        success: false,
        message: "Invalid announcement ID"
      });
    }

    const announcement = await Announcement.findByIdAndDelete(id);

    if (!announcement) {
      return res.status(404).json({
        success: false,
        message: "Announcement not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Announcement deleted successfully"
    });

  } catch (error) {
    console.error("Delete announcement error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

// @desc    Toggle announcement status
// @route   PUT /api/admin/announcements/:id/toggle
// @access  Private/Admin
export const toggleAnnouncement = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id as any)) {
      return res.status(400).json({
        success: false,
        message: "Invalid announcement ID"
      });
    }

    const announcement = await Announcement.findById(id);
    if (!announcement) {
      return res.status(404).json({
        success: false,
        message: "Announcement not found"
      });
    }

    announcement.isActive = !announcement.isActive;
    await announcement.save();

    res.status(200).json({
      success: true,
      message: `Announcement ${announcement.isActive ? "activated" : "deactivated"} successfully`,
      isActive: announcement.isActive
    });

  } catch (error) {
    console.error("Toggle announcement error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

// @desc    Reorder announcements
// @route   POST /api/admin/announcements/reorder
// @access  Private/Admin
export const reorderAnnouncements = async (req: Request, res: Response) => {
  try {
    const { announcements } = req.body;

    if (!Array.isArray(announcements)) {
      return res.status(400).json({
        success: false,
        message: "Announcements array is required"
      });
    }

    const updatePromises = announcements.map(({ id, order }) =>
      Announcement.findByIdAndUpdate(id, { displayOrder: order })
    );

    await Promise.all(updatePromises);

    res.status(200).json({
      success: true,
      message: "Announcements reordered successfully"
    });

  } catch (error) {
    console.error("Reorder announcements error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};