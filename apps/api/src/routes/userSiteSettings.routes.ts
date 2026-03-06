import express from 'express';
import SiteSettings from '../models/SiteSettingsModel';
import Brand from '../models/BrandModel';

const router = express.Router();

// Get site settings for current brand
router.get('/', async (req, res) => {
  try {
    const brandSlug = req.headers['x-brand'] as string;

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

    // Get settings for this brand
    let settings = await SiteSettings.findOne({ brandId: brand._id }).lean();

    // Create default settings if not exists
    if (!settings) {
      settings = {
        brandId: brand._id,
        freeShippingEnabled: false,
        freeShippingMinAmount: 500,
        taxEnabled: true,
        taxRate: 5,
        currency: 'INR',
        currencySymbol: '₹',
        minOrderAmount: 0,
        maxOrderAmount: 0
      };
    }

    return res.status(200).json({
      success: true,
      settings: {
        freeShippingEnabled: settings.freeShippingEnabled,
        freeShippingMinAmount: settings.freeShippingMinAmount,
        taxEnabled: settings.taxEnabled,
        taxRate: settings.taxRate,
        currency: settings.currency,
        currencySymbol: settings.currencySymbol,
        minOrderAmount: settings.minOrderAmount,
        maxOrderAmount: settings.maxOrderAmount
      }
    });

  } catch (error) {
    console.error('Error fetching site settings:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

export default router;