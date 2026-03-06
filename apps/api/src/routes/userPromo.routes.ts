import express from 'express';
import PromoCode from '../models/PromoCodeModel';
import Brand from '../models/BrandModel';
import User from '../models/UsersModel'

const router = express.Router();

// Validate promo code at checkout
router.post('/validate', async (req, res) => {
  try {
    const { code, cartTotal, userId } = req.body;
    const brandSlug = req.headers['x-brand'] as string;

    if (!code || !cartTotal) {
      return res.status(400).json({
        success: false,
        message: 'Code and cart total are required'
      });
    }

    if (!brandSlug) {
      return res.status(400).json({
        success: false,
        message: 'Brand header is required'
      });
    }

    // Find brand by slug
    const brand = await Brand.findOne({ slug: brandSlug });
    
    if (!brand) {
      return res.status(404).json({
        success: false,
        message: 'Brand not found'
      });
    }

    const now = new Date();

    // Find active promo code for this brand
    const promo = await PromoCode.findOne({
      code: code.toUpperCase(),
      brandId: brand._id,
      status: 'active',
      startDate: { $lte: now },
      endDate: { $gte: now }
    });

    if (!promo) {
      return res.status(404).json({
        success: false,
        message: 'Invalid or expired promo code'
      });
    }

    // Check min order value
    if (promo.minOrderValue && cartTotal < promo.minOrderValue) {
      return res.status(400).json({
        success: false,
        message: `Minimum order value of ₹${promo.minOrderValue} required for this code`
      });
    }

    // Check overall usage limit
    if (promo.usageLimit && promo.usedCount >= promo.usageLimit) {
      return res.status(400).json({
        success: false,
        message: 'Promo code usage limit exceeded'
      });
    }

    // Check per-user limit if userId provided
    if (userId && promo.perUserLimit) {
      // You would need to track user usage in a separate collection
      // For now, we'll skip this check or implement later
    }

    // Calculate discount
    let discountAmount = 0;
    
    if (promo.discountType === 'percentage') {
      discountAmount = (cartTotal * promo.discountValue) / 100;
      // Apply max discount cap if exists
      if (promo.maxDiscountAmount && discountAmount > promo.maxDiscountAmount) {
        discountAmount = promo.maxDiscountAmount;
      }
    } else {
      // Fixed amount discount
      discountAmount = promo.discountValue;
    }

    // Ensure discount doesn't exceed cart total
    discountAmount = Math.min(discountAmount, cartTotal);

    // Increment used count (optional - can be done when order is placed)
    // await PromoCode.findByIdAndUpdate(promo._id, { $inc: { usedCount: 1 } });

    return res.status(200).json({
      success: true,
      message: 'Promo code applied successfully',
      data: {
        code: promo.code,
        discountType: promo.discountType,
        discountValue: promo.discountValue,
        discountAmount,
        finalTotal: cartTotal - discountAmount
      }
    });

  } catch (error) {
    console.error('Error validating promo:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get active promos for display (optional)
router.get('/active', async (req, res) => {
  try {
    const brandSlug = req.headers['x-brand'] as string;

    if (!brandSlug) {
      return res.status(400).json({
        success: false,
        message: 'Brand header is required'
      });
    }

    const brand = await Brand.findOne({ slug: brandSlug });
    
    if (!brand) {
      return res.status(404).json({
        success: false,
        message: 'Brand not found'
      });
    }

    const now = new Date();

    const promos = await PromoCode.find({
      brandId: brand._id,
      status: 'active',
      startDate: { $lte: now },
      endDate: { $gte: now }
    })
      .select('code description discountType discountValue minOrderValue endDate')
      .sort({ createdAt: -1 })
      .limit(5)
      .lean();

    return res.status(200).json({
      success: true,
      promos
    });

  } catch (error) {
    console.error('Error fetching promos:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

export default router;