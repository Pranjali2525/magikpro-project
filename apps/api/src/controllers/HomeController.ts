import { Request, Response } from 'express';
import mongoose from 'mongoose';
import Banner from '../models/BannerModel';
import Product from '../models/ProductModel';
import Category from '../models/CategoryModel';
import Brand from '../models/BrandModel';
import Review from '../models/ReviewModel';

const getUploadedFileUrl = (req: Request, fieldName: string): string | null => {
  const files = (req as Request & { files?: { [fieldname: string]: Express.Multer.File[] } }).files;
  if (files && files[fieldName] && files[fieldName].length > 0) {
    const uploadedFile = files[fieldName][0];
    const baseUrl = `${req.protocol}://${req.get("host")}`;
    return `${baseUrl}/uploads/${uploadedFile.filename}`;
  }
  return null;
};

// ==================== GET HOME PAGE DATA ====================
export const getHomeData = async (req: Request, res: Response) => {
  try {
    const brandSlug = req.headers['x-brand'] as string;

    if (!brandSlug) {
      return res.status(400).json({
        status: 'error',
        message: 'Brand header is required'
      });
    }

    // Find brand
    const brand = await Brand.findOne({ slug: brandSlug });
    
    if (!brand) {
      return res.status(404).json({
        status: 'error',
        message: 'Brand not found'
      });
    }

    // Fetch all home page data in parallel
    const [banners, featuredProducts, categories, testimonials] = await Promise.all([
      // 1. Get active banners for this brand
      Banner.find({ 
        brandId: brand._id, 
        active: true 
      })
      .sort({ order: 1 })
      .lean(),

      // 2. Get featured products (you can add a 'featured' field to products or use logic)
      Product.find({ 
        brandId: brand._id,
        stock: { $gt: 0 }
      })
      .sort({ createdAt: -1 })
      .limit(8)
      .select('name slug price originalPrice images description stock hoverImageIndex')
      .populate('categoryId', 'name slug')
      .lean(),

      // 3. Get categories with product counts
      Category.aggregate([
        { $match: { brandId: brand._id } },
        {
          $lookup: {
            from: 'products',
            localField: '_id',
            foreignField: 'categoryId',
            as: 'products'
          }
        },
        {
          $addFields: {
            productCount: { $size: '$products' }
          }
        },
        { $sort: { name: 1 } },
        { $limit: 6 }
      ]),

      // 4. Get top 10 testimonials
      Review.find({ brandId: brand._id, topReviewOrder: { $ne: null } })
        .sort({ topReviewOrder: 1 })
        .limit(10)
        .lean()
    ]);

    // Format featured products
    const formattedProducts = featuredProducts.map(product => ({
      id: product._id,
      name: product.name,
      slug: product.slug,
      price: product.price,
      originalPrice: product.originalPrice,
      images: product.images,
      hoverImageIndex: product.hoverImageIndex,
      description: product.description.substring(0, 100) + '...',
      stock: product.stock,
      category: product.categoryId ? {
        id: (product.categoryId as any)._id,
        name: (product.categoryId as any).name,
        slug: (product.categoryId as any).slug
      } : null
    }));

    // Format categories
    const formattedCategories = categories.map(cat => ({
      id: cat._id,
      name: cat.name,
      slug: cat.slug,
      productCount: cat.productCount || 0
    }));

    // Format banners
    const formattedBanners = banners.map(banner => ({
      id: banner._id,
      title: banner.title,
      subtitle: banner.subtitle,
      description: banner.description,
      image: banner.image,
      mobileImage: banner.mobileImage || banner.image,
      link: banner.link,
      buttonText: banner.buttonText,
      buttonColor: banner.buttonColor || brand.primaryColor
    }));

    // Format Testimonials
    const formattedTestimonials = testimonials.map(review => ({
      id: review._id.toString(),
      name: review.userName,
      content: review.comment,
      rating: review.rating,
      role: 'Verified Customer',
    }));

    // Brand introduction text (customize per brand)
    const brandIntro = {
      title: `Welcome to ${brand.name}`,
      description: brandSlug === 'magikpro' 
        ? 'Discover innovative solutions for your digital transformation journey with our cutting-edge technology platform.'
        : 'Embrace a healthier lifestyle with our natural, organic nutrition products designed for your wellbeing.',
      image: brand.logo,
      yearsInBusiness: new Date().getFullYear() - 2020, // Assuming founded in 2020
      customers: '10,000+',
      products: await Product.countDocuments({ brandId: brand._id })
    };

    return res.status(200).json({
      status: 'success',
      data: {
        brand: {
          id: brand._id,
          name: brand.name,
          slug: brand.slug,
          logo: brand.logo,
          primaryColor: brand.primaryColor,
          secondaryColor: brand.secondaryColor
        },
        banners: formattedBanners,
        brandIntro,
        featuredProducts: formattedProducts,
        categories: formattedCategories,
        testimonials: formattedTestimonials,
        stats: {
          products: await Product.countDocuments({ brandId: brand._id }),
          categories: formattedCategories.length,
          activeBanners: banners.length
        }
      }
    });

  } catch (error) {
    console.error('Get home data error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to fetch home page data'
    });
  }
};

// ==================== GET BANNERS (for admin) ====================
export const getBanners = async (req: Request, res: Response) => {
  try {
    const brandId = req.query.brandId as string;

    if (!brandId || !mongoose.Types.ObjectId.isValid(brandId)) {
      return res.status(400).json({
        status: 'error',
        message: 'Valid brand ID is required'
      });
    }

    const banners = await Banner.find({ brandId })
      .sort({ order: 1 })
      .lean();

    return res.status(200).json({
      status: 'success',
      data: banners
    });

  } catch (error) {
    console.error('Get banners error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to fetch banners'
    });
  }
};

// ==================== CREATE BANNER (admin) ====================
export const createBanner = async (req: Request, res: Response) => {
  try {
    const { brandId, title, subtitle, description, link, buttonText, buttonColor, order } = req.body;
    let { image, mobileImage } = req.body;

    const uploadedImage = getUploadedFileUrl(req, 'imageFile');
    if (uploadedImage) {
      image = uploadedImage;
    }

    const uploadedMobileImage = getUploadedFileUrl(req, 'mobileImageFile');
    if (uploadedMobileImage) {
      mobileImage = uploadedMobileImage;
    }

    if (!brandId || !title || !image) {
      return res.status(400).json({
        status: 'error',
        message: 'Brand ID, title and image are required'
      });
    }

    const banner = await Banner.create({
      brandId,
      title,
      subtitle,
      description,
      image,
      mobileImage,
      link,
      buttonText,
      buttonColor,
      order: order || 0,
      active: true
    });

    return res.status(201).json({
      status: 'success',
      message: 'Banner created successfully',
      data: banner
    });

  } catch (error) {
    console.error('Create banner error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to create banner'
    });
  }
};

// ==================== UPDATE BANNER (admin) ====================
export const updateBanner = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updates = { ...req.body };

    const uploadedImage = getUploadedFileUrl(req, 'imageFile');
    if (uploadedImage) {
      updates.image = uploadedImage;
    }

    const uploadedMobileImage = getUploadedFileUrl(req, 'mobileImageFile');
    if (uploadedMobileImage) {
      updates.mobileImage = uploadedMobileImage;
    }

    if (!mongoose.Types.ObjectId.isValid(id as any)) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid banner ID'
      });
    }

    const banner = await Banner.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true }
    );

    if (!banner) {
      return res.status(404).json({
        status: 'error',
        message: 'Banner not found'
      });
    }

    return res.status(200).json({
      status: 'success',
      message: 'Banner updated successfully',
      data: banner
    });

  } catch (error) {
    console.error('Update banner error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to update banner'
    });
  }
};

// ==================== DELETE BANNER (admin) ====================
export const deleteBanner = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id as any)) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid banner ID'
      });
    }

    const banner = await Banner.findByIdAndDelete(id);

    if (!banner) {
      return res.status(404).json({
        status: 'error',
        message: 'Banner not found'
      });
    }

    return res.status(200).json({
      status: 'success',
      message: 'Banner deleted successfully'
    });

  } catch (error) {
    console.error('Delete banner error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to delete banner'
    });
  }
};

// ==================== REORDER BANNERS (admin) ====================
export const reorderBanners = async (req: Request, res: Response) => {
  try {
    const { banners } = req.body; // Array of { id, order }

    if (!Array.isArray(banners)) {
      return res.status(400).json({
        status: 'error',
        message: 'Banners array is required'
      });
    }

    const updatePromises = banners.map(({ id, order }) => 
      Banner.findByIdAndUpdate(id, { order })
    );

    await Promise.all(updatePromises);

    return res.status(200).json({
      status: 'success',
      message: 'Banners reordered successfully'
    });

  } catch (error) {
    console.error('Reorder banners error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to reorder banners'
    });
  }
};