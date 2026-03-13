import { Request, Response } from 'express';
import Product from '../models/ProductModel';
import Brand from '../models/BrandModel';
import Category from '../models/CategoryModel';
import { getTopProducts } from '../services/analytics.service';
import mongoose from 'mongoose';

interface ProductRequest extends Request {
  brand?: {
    id: string;
    slug: string;
    name: string;
  };
}

// ==================== GET ALL PRODUCTS (BRAND SPECIFIC) ====================
export const getAllProducts = async (req: ProductRequest, res: Response) => {
  try {
    const brandSlug = req.brand?.slug || req.headers['x-brand'] as string;

    if (!brandSlug) {
      return res.status(400).json({
        status: 'error',
        message: 'Brand is required'
      });
    }

    // Find brand to get brandId
    const brand = await Brand.findOne({ slug: brandSlug });

    if (!brand) {
      return res.status(404).json({
        status: 'error',
        message: 'Brand not found'
      });
    }

    // Pagination
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 12;
    const skip = (page - 1) * limit;

    // Filtering
    const filter: any = { brandId: brand._id };

    // Filter by category
    if (req.query.category) {
      const category = await Category.findOne({
        brandId: brand._id,
        slug: req.query.category
      });
      if (category) {
        filter.categoryId = category._id;
      }
    }

    // Filter by price range
    if (req.query.minPrice || req.query.maxPrice) {
      filter.price = {};
      if (req.query.minPrice) filter.price.$gte = parseInt(req.query.minPrice as string);
      if (req.query.maxPrice) filter.price.$lte = parseInt(req.query.maxPrice as string);
    }

    // Search by name/description
    if (req.query.search) {
      filter.$or = [
        { name: { $regex: req.query.search, $options: 'i' } },
        { description: { $regex: req.query.search, $options: 'i' } }
      ];
    }

    // Sorting
    const sort: any = {};
    if (req.query.sortBy) {
      const sortField = req.query.sortBy as string;
      const sortOrder = req.query.sortOrder === 'desc' ? -1 : 1;
      sort[sortField] = sortOrder;
    } else {
      sort.createdAt = -1; // Default: newest first
    }

    // Execute query
    const products = await Product.find(filter)
      .populate('categoryId', 'name slug')
      .sort(sort)
      .skip(skip)
      .limit(limit)
      .lean();

    // Get total count for pagination
    const total = await Product.countDocuments(filter);

    // Get categories for this brand (for filters)
    const categories = await Category.find({ brandId: brand._id })
      .select('name slug')
      .lean();

    return res.status(200).json({
      status: 'success',
      data: {
        products: products.map(product => ({
          id: product._id,
          name: product.name,
          slug: product.slug,
          description: product.description.substring(0, 150) + '...',
          price: product.price,
          images: product.images,
          category: product.categoryId ? {
            id: (product.categoryId as any)._id,
            name: (product.categoryId as any).name,
            slug: (product.categoryId as any).slug
          } : null,
          stock: product.stock,
          createdAt: product.createdAt
        })),
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit)
        },
        filters: {
          categories: categories.map(cat => ({
            id: cat._id,
            name: cat.name,
            slug: cat.slug
          }))
        }
      }
    });

  } catch (error) {
    console.error('Get all products error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to fetch products'
    });
  }
};

// ==================== GET SINGLE PRODUCT BY SLUG ====================
export const getProductBySlug = async (req: ProductRequest, res: Response) => {
  try {
    const brandSlug = req.brand?.slug || req.headers['x-brand'] as string;
    const { slug } = req.params;

    if (!brandSlug) {
      return res.status(400).json({
        status: 'error',
        message: 'Brand is required'
      });
    }

    if (!slug) {
      return res.status(400).json({
        status: 'error',
        message: 'Product slug is required'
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

    // Find product by slug and brand
    const product = await Product.findOne({
      slug: slug,
      brandId: brand._id
    })
      .populate('categoryId', 'name slug')
      .lean();

    if (!product) {
      return res.status(404).json({
        status: 'error',
        message: 'Product not found'
      });
    }

    // Get related products (same brand, similar category)
    const relatedProducts = await Product.find({
      brandId: brand._id,
      categoryId: product.categoryId,
      _id: { $ne: product._id }
    })
      .limit(4)
      .select('name slug price images description stock categoryId')
      .populate('categoryId', 'name slug')
      .lean();

    return res.status(200).json({
      status: 'success',
      data: {
        product: {
          id: product._id,
          name: product.name,
          slug: product.slug,
          description: product.description,
          price: product.price,
          images: product.images,
          stock: product.stock,
          ingredients: product.ingredients || [],
          benefits: product.benefits || [],
          usageInstructions: product.usageInstructions || null,
          nutrition: product.nutrition || {},
          seo: product.seo || {},
          category: product.categoryId ? {
            id: (product.categoryId as any)._id,
            name: (product.categoryId as any).name,
            slug: (product.categoryId as any).slug
          } : null,
          createdAt: product.createdAt,
          updatedAt: product.updatedAt
        },
        relatedProducts: relatedProducts.map(p => ({
          id: p._id,
          name: p.name,
          slug: p.slug,
          price: p.price,
          images: p.images,
          description: p.description.substring(0, 100) + '...',
          stock: p.stock,
          category: p.categoryId ? {
            id: (p.categoryId as any)._id,
            name: (p.categoryId as any).name,
            slug: (p.categoryId as any).slug
          } : null
        }))
      }
    });

  } catch (error) {
    console.error('Get product by slug error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to fetch product'
    });
  }
};

// ==================== GET PRODUCTS BY CATEGORY ====================
export const getProductsByCategory = async (req: ProductRequest, res: Response) => {
  try {
    const brandSlug = req.brand?.slug || req.headers['x-brand'] as string;
    const { categorySlug } = req.params;

    if (!brandSlug || !categorySlug) {
      return res.status(400).json({
        status: 'error',
        message: 'Brand and category are required'
      });
    }

    // Find brand
    const brand = await Brand.findOne({ slug: brandSlug });
    if (!brand) {
      return res.status(404).json({ status: 'error', message: 'Brand not found' });
    }

    // Find category
    const category = await Category.findOne({
      brandId: brand._id,
      slug: categorySlug
    });

    if (!category) {
      return res.status(404).json({ status: 'error', message: 'Category not found' });
    }

    // Pagination
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 12;
    const skip = (page - 1) * limit;

    // Get products
    const products = await Product.find({
      brandId: brand._id,
      categoryId: category._id
    })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean();

    const total = await Product.countDocuments({
      brandId: brand._id,
      categoryId: category._id
    });

    return res.status(200).json({
      status: 'success',
      data: {
        category: {
          id: category._id,
          name: category.name,
          slug: category.slug
        },
        products: products.map(p => ({
          id: p._id,
          name: p.name,
          slug: p.slug,
          price: p.price,
          images: p.images,
          description: p.description.substring(0, 150) + '...'
        })),
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit)
        }
      }
    });

  } catch (error) {
    console.error('Get products by category error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to fetch products'
    });
  }
};


export const getTopSellingProducts = async (req: ProductRequest, res: Response) => {
  try {

    const brandId = req.brand?.id;

    const products = await getTopProducts(5, brandId);

    const cleanedProducts = products.map(({ totalSold, revenue, ...rest }) => rest);

    res.status(200).json({
      success: true,
      data: cleanedProducts
    });

  } catch (error) {
    console.error("Top products error:", error);

    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};