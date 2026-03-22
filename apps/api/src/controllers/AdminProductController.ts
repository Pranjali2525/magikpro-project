import { Request, Response } from "express";
import Product from "../models/ProductModel";
import Brand from "../models/BrandModel";
import Category from "../models/CategoryModel";
import mongoose from "mongoose";

const parseJsonIfString = <T>(value: unknown, fallback: T): T => {
  if (typeof value !== "string") {
    return (value as T) ?? fallback;
  }

  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
};

const normalizeStringArray = (value: unknown): string[] => {
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean);
  }

  if (typeof value === "string") {
    const parsed = parseJsonIfString<unknown>(value, value);

    if (Array.isArray(parsed)) {
      return parsed.map((item) => String(item).trim()).filter(Boolean);
    }

    return value
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean);
  }

  return [];
};

const getUploadedImageUrls = (req: Request): string[] => {
  if (!req.files || !Array.isArray(req.files)) {
    return [];
  }

  const baseUrl = `${req.protocol}://${req.get("host")}`;
  return req.files.map((file: any) => `${baseUrl}/uploads/${file.filename}`);
};


export const createProduct = async (req: Request, res: Response) => {
  try {
    const {
      brandId,
      name,
      description,
      categoryId,
      price,
      originalPrice,
      stock,
      images,
      hoverImageIndex,
      ingredients,
      benefits,
      usageInstructions,
      nutrition,
      seo
    } = req.body;

    const normalizedIngredients = normalizeStringArray(ingredients);
    const normalizedBenefits = normalizeStringArray(benefits);
    const normalizedNutrition = parseJsonIfString<Record<string, string>>(nutrition, nutrition || {});
    const normalizedSeo = parseJsonIfString<Record<string, unknown>>(seo, seo || {});

    if (normalizedSeo && Object.prototype.hasOwnProperty.call(normalizedSeo, "keywords")) {
      normalizedSeo.keywords = normalizeStringArray((normalizedSeo as any).keywords);
    }

    const parsedHoverImageIndex = Number(hoverImageIndex);
    const normalizedHoverImageIndex =
      hoverImageIndex === undefined || hoverImageIndex === null || hoverImageIndex === ""
        ? undefined
        : Number.isInteger(parsedHoverImageIndex) && parsedHoverImageIndex >= 1
          ? parsedHoverImageIndex
          : undefined;

    const parsedPrice = Number(price);
    const normalizedPrice =
      Number.isFinite(parsedPrice) && parsedPrice >= 0
        ? Math.round(parsedPrice)
        : undefined;

    const parsedOriginalPrice = Number(originalPrice);
    const normalizedOriginalPrice =
      originalPrice === undefined || originalPrice === null || originalPrice === ""
        ? undefined
        : Number.isFinite(parsedOriginalPrice) && parsedOriginalPrice >= 0
          ? Math.round(parsedOriginalPrice)
          : undefined;

    if (!brandId || !name || normalizedPrice === undefined || !description) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields: brandId, name, price, description"
      });
    }

    
    const brand = await Brand.findById(brandId);
    if (!brand) {
      return res.status(400).json({
        success: false,
        message: "Brand not found"
      });
    }

    
    if (categoryId) {
      const category = await Category.findById(categoryId);
      if (!category) {
        return res.status(400).json({
          success: false,
          message: "Category not found"
        });
      }
    }

    

    let imageUrls: string[] = [];

    imageUrls = [...imageUrls, ...getUploadedImageUrls(req)];

   
   if (req.body.images) {
  if (Array.isArray(req.body.images)) {
    imageUrls = [...imageUrls, ...req.body.images];
  } else if (typeof req.body.images === "string") {
    const urls = req.body.images
      .split("\n")
      .map((url: string) => url.trim())
      .filter((url: string) => url !== "");

    imageUrls = [...imageUrls, ...urls];
  }
}

    const product = await Product.create({
      brandId,
      name,
      description,
      categoryId,
      price: normalizedPrice,
      originalPrice: normalizedOriginalPrice,
      stock: stock || 0,
      hoverImageIndex: normalizedHoverImageIndex,
      images: imageUrls,
      ingredients: normalizedIngredients,
      benefits: normalizedBenefits,
      usageInstructions: usageInstructions || "",
      nutrition: normalizedNutrition,
      seo: normalizedSeo
    });

   
    await product.populate([
      { path: "brandId", select: "name slug" },
      { path: "categoryId", select: "name" }
    ]);

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      product
    });

  } catch (error: any) {
    console.error("Create product error:", error);

   
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Product with this name already exists"
      });
    }

    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const getProducts = async (req: Request, res: Response) => {
  try {
    const { brandId, categoryId, search, page = 1, limit = 10 } = req.query;

    // Build filter object
    const filter: any = {};
    
    if (brandId) {
      filter.brandId = brandId;
    }
    
    if (categoryId) {
      filter.categoryId = categoryId;
    }
    
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } }
      ];
    }

    // Pagination
    const pageNum = parseInt(page as string);
    const limitNum = parseInt(limit as string);
    const skip = (pageNum - 1) * limitNum;

    // Get products with brand and category info
    const products = await Product.find(filter)
      .populate("brandId", "name slug logo")
      .populate("categoryId", "name")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum);

    // Get total count
    const total = await Product.countDocuments(filter);

    res.status(200).json({
      success: true,
      products,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        pages: Math.ceil(total / limitNum)
      }
    });

  } catch (error) {
    console.error("Get products error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const getProductsByBrand = async (req: Request, res: Response) => {
  try {
    const { brandId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(brandId  as string)) {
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

    const products = await Product.find({ brandId })
      .populate("categoryId", "name")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      brand: {
        id: brand._id,
        name: brand.name,
        slug: brand.slug
      },
      products
    });

  } catch (error) {
    console.error("Get products by brand error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const getProductById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id  as string)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID"
      });
    }

    const product = await Product.findById(id)
      .populate("brandId", "name slug logo email phone")
      .populate("categoryId", "name");

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    res.status(200).json({
      success: true,
      product
    });

  } catch (error) {
    console.error("Get product by ID error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const updateProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    if (Object.prototype.hasOwnProperty.call(updates, "ingredients")) {
      updates.ingredients = normalizeStringArray(updates.ingredients);
    }

    if (Object.prototype.hasOwnProperty.call(updates, "benefits")) {
      updates.benefits = normalizeStringArray(updates.benefits);
    }

    if (Object.prototype.hasOwnProperty.call(updates, "nutrition") && typeof updates.nutrition === "string") {
      updates.nutrition = parseJsonIfString<Record<string, string>>(updates.nutrition, {});
    }

    if (Object.prototype.hasOwnProperty.call(updates, "seo") && typeof updates.seo === "string") {
      updates.seo = parseJsonIfString<Record<string, unknown>>(updates.seo, {});
      if (updates.seo && Object.prototype.hasOwnProperty.call(updates.seo, "keywords")) {
        (updates.seo as any).keywords = normalizeStringArray((updates.seo as any).keywords);
      }
    }

    const uploadedImageUrls = getUploadedImageUrls(req);
    if (uploadedImageUrls.length > 0 || Object.prototype.hasOwnProperty.call(updates, "images")) {
      updates.images = [
        ...normalizeStringArray(updates.images),
        ...uploadedImageUrls,
      ];
    }

    if (Object.prototype.hasOwnProperty.call(updates, "hoverImageIndex")) {
      const parsedHoverImageIndex = Number(updates.hoverImageIndex);
      updates.hoverImageIndex =
        updates.hoverImageIndex === undefined || updates.hoverImageIndex === null || updates.hoverImageIndex === ""
          ? undefined
          : Number.isInteger(parsedHoverImageIndex) && parsedHoverImageIndex >= 1
            ? parsedHoverImageIndex
            : undefined;
    }

    if (Object.prototype.hasOwnProperty.call(updates, "originalPrice")) {
      const parsedOriginalPrice = Number(updates.originalPrice);
      updates.originalPrice =
        updates.originalPrice === undefined || updates.originalPrice === null || updates.originalPrice === ""
          ? undefined
          : Number.isFinite(parsedOriginalPrice) && parsedOriginalPrice >= 0
            ? Math.round(parsedOriginalPrice)
            : undefined;
    }

    if (Object.prototype.hasOwnProperty.call(updates, "price")) {
      const parsedPrice = Number(updates.price);
      updates.price =
        Number.isFinite(parsedPrice) && parsedPrice >= 0
          ? Math.round(parsedPrice)
          : updates.price;
    }

    if (!mongoose.Types.ObjectId.isValid(id  as string)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID"
      });
    }

    // If brandId is being updated, verify brand exists
    if (updates.brandId) {
      const brand = await Brand.findById(updates.brandId);
      if (!brand) {
        return res.status(400).json({
          success: false,
          message: "Brand not found"
        });
      }
    }

    // If categoryId is being updated, verify category exists
    if (updates.categoryId) {
      const category = await Category.findById(updates.categoryId);
      if (!category) {
        return res.status(400).json({
          success: false,
          message: "Category not found"
        });
      }
    }

    const product = await Product.findByIdAndUpdate(
      id,
      { ...updates },
      { new: true, runValidators: true }
    )
    .populate("brandId", "name slug")
    .populate("categoryId", "name");

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      product
    });

  } catch (error: any) {
    console.error("Update product error:", error);
    
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Product with this name already exists"
      });
    }

    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

export const deleteProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id as string)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID"
      });
    }

    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Product deleted successfully"
    });

  } catch (error) {
    console.error("Delete product error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};