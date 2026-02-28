import { Response } from 'express';
import mongoose from 'mongoose';
import Wishlist from '../models/WishlistModel';
import Product from '../models/ProductModel';
import { AuthRequest, AddToWishlistInput, WishlistApiResponse } from '../types/wishlist.types';

// Helper to format wishlist response
const formatWishlist = (wishlist: any) => ({
  id: wishlist._id,
  userId: wishlist.userId,
  brand: wishlist.brand,
  items: wishlist.items.map((item: any) => ({
    productId: item.productId,
    addedAt: item.addedAt,
    productSnapshot: {
      name: item.productSnapshot.name,
      slug: item.productSnapshot.slug,
      price: item.productSnapshot.price,
      image: item.productSnapshot.image,
      inStock: item.productSnapshot.inStock,
    },
  })),
  totalItems: wishlist.totalItems,
  createdAt: wishlist.createdAt,
  updatedAt: wishlist.updatedAt,
});

// ==================== GET WISHLIST ====================
export const getWishlist = async (req: AuthRequest, res: Response<WishlistApiResponse>) => {
  try {
    const userId = req.user?.id;
    const brandSlug = req.brand?.slug;

    if (!userId || !brandSlug) {
      return res.status(401).json({
        status: 'error',
        message: 'Unauthorized',
      });
    }

    // Find or create wishlist
    let wishlist = await Wishlist.findOne({ userId, brand: brandSlug });

    if (!wishlist) {
      wishlist = await Wishlist.create({
        userId,
        brand: brandSlug,
        items: [],
      });
    }

    // Update stock status for each item
    for (const item of wishlist.items) {
      const product = await Product.findById(item.productId).select('stock');
      if (product) {
        item.productSnapshot.inStock = product.stock > 0;
      }
    }
    await wishlist.save();

    return res.status(200).json({
      status: 'success',
      data: {
        wishlist: formatWishlist(wishlist),
      },
    });
  } catch (error) {
    console.error('Get wishlist error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to fetch wishlist',
    });
  }
};

// ==================== ADD TO WISHLIST ====================
export const addToWishlist = async (
  req: AuthRequest<{}, {}, AddToWishlistInput>,
  res: Response<WishlistApiResponse>
) => {
  try {
    const userId = req.user?.id;
    const brandSlug = req.brand?.slug;
    const { productId } = req.body;

    if (!userId || !brandSlug) {
      return res.status(401).json({
        status: 'error',
        message: 'Unauthorized',
      });
    }

    // Validate productId
    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid product ID',
      });
    }

    // Find product and verify it belongs to the same brand
    const product = await Product.findOne({
      _id: productId,
      brandId: req.brand?.id,
    });

    if (!product) {
      return res.status(404).json({
        status: 'error',
        message: 'Product not found',
      });
    }

    // Find or create wishlist
    let wishlist = await Wishlist.findOne({ userId, brand: brandSlug });

    if (!wishlist) {
      wishlist = new Wishlist({
        userId,
        brand: brandSlug,
        items: [],
      });
    }

    // Check if product already in wishlist
    const existingItem = wishlist.items.find(
      (item : any) => item.productId.toString() === productId
    );

    if (existingItem) {
      return res.status(400).json({
        status: 'error',
        message: 'Product already in wishlist',
      });
    }

    // Add to wishlist with product snapshot
    wishlist.items.push({
      productId: product._id,
      addedAt: new Date(),
      productSnapshot: {
        name: product.name,
        slug: product.slug,
        price: product.price,
        image: product.images?.[0] || '',
        inStock: product.stock > 0,
      },
    });

    await wishlist.save();

    return res.status(200).json({
      status: 'success',
      message: 'Added to wishlist',
      data: {
        wishlist: formatWishlist(wishlist),
      },
    });
  } catch (error) {
    console.error('Add to wishlist error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to add to wishlist',
    });
  }
};

// ==================== REMOVE FROM WISHLIST ====================
export const removeFromWishlist = async (
  req: AuthRequest<{ productId: string }>,
  res: Response<WishlistApiResponse>
) => {
  try {
    const userId = req.user?.id;
    const brandSlug = req.brand?.slug;
    const { productId } = req.params;

    if (!userId || !brandSlug) {
      return res.status(401).json({
        status: 'error',
        message: 'Unauthorized',
      });
    }

    // Validate productId
    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid product ID',
      });
    }

    // Find wishlist
    const wishlist = await Wishlist.findOne({ userId, brand: brandSlug });

    if (!wishlist) {
      return res.status(404).json({
        status: 'error',
        message: 'Wishlist not found',
      });
    }

    // Remove item
    wishlist.items = wishlist.items.filter(
      (item : any) => item.productId.toString() !== productId
    );

    await wishlist.save();

    return res.status(200).json({
      status: 'success',
      message: 'Removed from wishlist',
      data: {
        wishlist: formatWishlist(wishlist),
      },
    });
  } catch (error) {
    console.error('Remove from wishlist error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to remove from wishlist',
    });
  }
};

// ==================== CLEAR WISHLIST ====================
export const clearWishlist = async (req: AuthRequest, res: Response<WishlistApiResponse>) => {
  try {
    const userId = req.user?.id;
    const brandSlug = req.brand?.slug;

    if (!userId || !brandSlug) {
      return res.status(401).json({
        status: 'error',
        message: 'Unauthorized',
      });
    }

    // Find and update wishlist
    const wishlist = await Wishlist.findOneAndUpdate(
      { userId, brand: brandSlug },
      { $set: { items: [] } },
      { new: true }
    );

    if (!wishlist) {
      // Create empty wishlist if doesn't exist
      const newWishlist = await Wishlist.create({
        userId,
        brand: brandSlug,
        items: [],
      });
      
      return res.status(200).json({
        status: 'success',
        message: 'Wishlist cleared',
        data: {
          wishlist: formatWishlist(newWishlist),
        },
      });
    }

    return res.status(200).json({
      status: 'success',
      message: 'Wishlist cleared',
      data: {
        wishlist: formatWishlist(wishlist),
      },
    });
  } catch (error) {
    console.error('Clear wishlist error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to clear wishlist',
    });
  }
};

// ==================== MOVE TO CART ====================
export const moveToCart = async (
  req: AuthRequest<{ productId: string }>,
  res: Response<WishlistApiResponse>
) => {
  try {
    const userId = req.user?.id;
    const brandSlug = req.brand?.slug;
    const { productId } = req.params;

    if (!userId || !brandSlug) {
      return res.status(401).json({
        status: 'error',
        message: 'Unauthorized',
      });
    }

    // Validate productId
    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid product ID',
      });
    }

    // Find wishlist
    const wishlist = await Wishlist.findOne({ userId, brand: brandSlug });

    if (!wishlist) {
      return res.status(404).json({
        status: 'error',
        message: 'Wishlist not found',
      });
    }

    // Check if product exists in wishlist
    const itemExists = wishlist.items.some(
      (item : any) => item.productId.toString() === productId
    );

    if (!itemExists) {
      return res.status(404).json({
        status: 'error',
        message: 'Product not found in wishlist',
      });
    }

    // Remove from wishlist (cart addition will be handled by frontend)
    wishlist.items = wishlist.items.filter(
      (item : any) => item.productId.toString() !== productId
    );

    await wishlist.save();

    return res.status(200).json({
      status: 'success',
      message: 'Product ready to add to cart',
      data: {
        wishlist: formatWishlist(wishlist),
      },
    });
  } catch (error) {
    console.error('Move to cart error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to move to cart',
    });
  }
};

// ==================== CHECK IF IN WISHLIST ====================
export const checkWishlistStatus = async (
  req: AuthRequest<{ productId: string }>,
  res: Response
) => {
  try {
    const userId = req.user?.id;
    const brandSlug = req.brand?.slug;
    const { productId } = req.params;

    if (!userId || !brandSlug) {
      return res.status(401).json({
        status: 'error',
        message: 'Unauthorized',
      });
    }

    const wishlist = await Wishlist.findOne({ userId, brand: brandSlug });

    if (!wishlist) {
      return res.status(200).json({
        status: 'success',
        data: { isInWishlist: false },
      });
    }

    const isInWishlist = wishlist.items.some(
      (item : any) => item.productId.toString() === productId
    );

    return res.status(200).json({
      status: 'success',
      data: { isInWishlist },
    });
  } catch (error) {
    console.error('Check wishlist status error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to check wishlist status',
    });
  }
};