import { Request, Response } from "express";
import mongoose from "mongoose";
import Brand from "../models/BrandModel";
import TrustedStory from "../models/TrustedStoryModel";

const resolveMediaType = (file: Express.Multer.File | undefined, requestedType?: string) => {
  if (file?.mimetype?.startsWith("video/")) {
    return "video";
  }

  if (file?.mimetype?.startsWith("image/")) {
    return "image";
  }

  if (requestedType === "video" || requestedType === "image") {
    return requestedType;
  }

  return "image";
};

const getUploadedMediaUrl = (req: Request): string | null => {
  const uploadedFile = (req as Request & { file?: Express.Multer.File }).file;
  if (!uploadedFile) {
    return null;
  }

  const baseUrl = `${req.protocol}://${req.get("host")}`;
  return `${baseUrl}/uploads/${uploadedFile.filename}`;
};

const toSingleString = (value: unknown): string => {
  if (Array.isArray(value)) {
    return value.length > 0 ? String(value[0]) : "";
  }

  if (value === undefined || value === null) {
    return "";
  }

  return String(value);
};

const normalizeMediaType = (value: unknown): "video" | "image" | null => {
  const parsed = toSingleString(value).trim().toLowerCase();
  if (parsed === "video" || parsed === "image") {
    return parsed;
  }
  return null;
};

const extractGoogleDriveFileId = (url: string): string | null => {
  const value = url.trim();
  if (!value) {
    return null;
  }

  const filePathMatch = value.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (filePathMatch?.[1]) {
    return filePathMatch[1];
  }

  const urlMatch = value.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (urlMatch?.[1]) {
    return urlMatch[1];
  }

  return null;
};

const normalizeMediaUrl = (url: string, mediaType: "video" | "image"): string => {
  const trimmed = url.trim();
  if (!trimmed || mediaType !== "video") {
    return trimmed;
  }

  const driveId = extractGoogleDriveFileId(trimmed);
  if (!driveId) {
    return trimmed;
  }

  // Use Drive preview endpoint so frontends can embed and play shared videos.
  return `https://drive.google.com/file/d/${driveId}/preview`;
};

export const getAdminTrustedStories = async (req: Request, res: Response) => {
  try {
    const brandId = req.query.brandId as string | undefined;
    const filter: Record<string, unknown> = {};

    if (brandId) {
      if (!mongoose.Types.ObjectId.isValid(brandId)) {
        return res.status(400).json({ status: "error", message: "Invalid brand ID" });
      }
      filter.brandId = brandId;
    }

    const stories = await TrustedStory.find(filter)
      .populate("brandId", "name slug logo")
      .sort({ displayOrder: 1, createdAt: -1 })
      .lean();

    return res.status(200).json({ status: "success", data: stories });
  } catch (error) {
    console.error("Get admin trusted stories error:", error);
    return res.status(500).json({ status: "error", message: "Failed to fetch trusted stories" });
  }
};

export const createTrustedStory = async (req: Request, res: Response) => {
  try {
    const { brandId, customerName, location, quote, mediaType, mediaUrl, displayOrder, active } = req.body;
    const uploadedFile = (req as Request & { file?: Express.Multer.File }).file;
    const normalizedBrandId = toSingleString(brandId);
    const normalizedCustomerName = toSingleString(customerName).trim();

    if (!normalizedBrandId || !normalizedCustomerName) {
      return res.status(400).json({
        status: "error",
        message: "brandId and customerName are required",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(normalizedBrandId)) {
      return res.status(400).json({ status: "error", message: "Invalid brand ID" });
    }

    const brand = await Brand.findById(normalizedBrandId);
    if (!brand) {
      return res.status(404).json({ status: "error", message: "Brand not found" });
    }

    const requestedMediaType = normalizeMediaType(mediaType);
    const finalMediaType = requestedMediaType || resolveMediaType(uploadedFile, toSingleString(mediaType));
    const uploadedMediaUrl = getUploadedMediaUrl(req);
    const providedMediaUrl = toSingleString(mediaUrl).trim();
    const finalMediaUrl = normalizeMediaUrl(uploadedMediaUrl || providedMediaUrl, finalMediaType);

    if (!finalMediaUrl) {
      return res.status(400).json({ status: "error", message: "media file or mediaUrl is required" });
    }

    const story = await TrustedStory.create({
      brandId: normalizedBrandId,
      customerName: normalizedCustomerName,
      location: location || "",
      quote: quote || "",
      mediaUrl: finalMediaUrl,
      mediaType: finalMediaType,
      displayOrder: Number.isFinite(Number(displayOrder)) ? Number(displayOrder) : 0,
      active: active === undefined ? true : active === "true" || active === true,
    });

    return res.status(201).json({
      status: "success",
      message: "Trusted story created successfully",
      data: story,
    });
  } catch (error) {
    console.error("Create trusted story error:", error);
    return res.status(500).json({ status: "error", message: "Failed to create trusted story" });
  }
};

export const updateTrustedStory = async (req: Request, res: Response) => {
  try {
    const storyId = toSingleString(req.params.id);

    if (!mongoose.Types.ObjectId.isValid(storyId)) {
      return res.status(400).json({ status: "error", message: "Invalid trusted story ID" });
    }

    const existing = await TrustedStory.findById(storyId);
    if (!existing) {
      return res.status(404).json({ status: "error", message: "Trusted story not found" });
    }

    const { brandId, customerName, location, quote, mediaType, mediaUrl, displayOrder, active } = req.body;
    const uploadedFile = (req as Request & { file?: Express.Multer.File }).file;
    const normalizedBrandId = toSingleString(brandId);
    const requestedMediaType = normalizeMediaType(mediaType);

    if (normalizedBrandId && !mongoose.Types.ObjectId.isValid(normalizedBrandId)) {
      return res.status(400).json({ status: "error", message: "Invalid brand ID" });
    }

    const uploadedMediaUrl = getUploadedMediaUrl(req);
    const providedMediaUrl = toSingleString(mediaUrl).trim();
    const nextMediaType = requestedMediaType || resolveMediaType(uploadedFile, existing.mediaType);
    const finalMediaUrl = normalizeMediaUrl(
      uploadedMediaUrl || providedMediaUrl || existing.mediaUrl,
      nextMediaType
    );

    if (!finalMediaUrl) {
      return res.status(400).json({ status: "error", message: "media file or mediaUrl is required" });
    }

    const updates: Record<string, unknown> = {
      mediaUrl: finalMediaUrl,
      mediaType: nextMediaType,
    };

    if (normalizedBrandId) updates.brandId = normalizedBrandId;
    if (customerName !== undefined) updates.customerName = toSingleString(customerName).trim();
    if (location !== undefined) updates.location = location;
    if (quote !== undefined) updates.quote = quote;
    if (displayOrder !== undefined && Number.isFinite(Number(displayOrder))) {
      updates.displayOrder = Number(displayOrder);
    }
    if (active !== undefined) {
      updates.active = active === "true" || active === true;
    }

    const story = await TrustedStory.findByIdAndUpdate(storyId, updates, {
      new: true,
      runValidators: true,
    }).populate("brandId", "name slug logo");

    return res.status(200).json({
      status: "success",
      message: "Trusted story updated successfully",
      data: story,
    });
  } catch (error) {
    console.error("Update trusted story error:", error);
    return res.status(500).json({ status: "error", message: "Failed to update trusted story" });
  }
};

export const deleteTrustedStory = async (req: Request, res: Response) => {
  try {
    const storyId = toSingleString(req.params.id);

    if (!mongoose.Types.ObjectId.isValid(storyId)) {
      return res.status(400).json({ status: "error", message: "Invalid trusted story ID" });
    }

    const deleted = await TrustedStory.findByIdAndDelete(storyId);
    if (!deleted) {
      return res.status(404).json({ status: "error", message: "Trusted story not found" });
    }

    return res.status(200).json({
      status: "success",
      message: "Trusted story deleted successfully",
    });
  } catch (error) {
    console.error("Delete trusted story error:", error);
    return res.status(500).json({ status: "error", message: "Failed to delete trusted story" });
  }
};

export const getPublicTrustedStories = async (req: Request, res: Response) => {
  try {
    const brandSlug = (req.query.brand as string) || (req.headers["x-brand"] as string);

    if (!brandSlug) {
      return res.status(400).json({ status: "error", message: "brand is required" });
    }

    const brand = await Brand.findOne({ slug: brandSlug }).lean();
    if (!brand) {
      return res.status(404).json({ status: "error", message: "Brand not found" });
    }

    const stories = await TrustedStory.find({
      brandId: brand._id,
      active: true,
    })
      .sort({ displayOrder: 1, createdAt: -1 })
      .select("customerName location quote mediaUrl mediaType")
      .lean();

    const data = stories.map((story) => ({
      id: String(story._id),
      customerName: story.customerName,
      location: story.location || "",
      quote: story.quote || "",
      mediaUrl: story.mediaUrl,
      mediaType: story.mediaType,
    }));

    return res.status(200).json({ status: "success", data });
  } catch (error) {
    console.error("Get public trusted stories error:", error);
    return res.status(500).json({ status: "error", message: "Failed to fetch trusted stories" });
  }
};
