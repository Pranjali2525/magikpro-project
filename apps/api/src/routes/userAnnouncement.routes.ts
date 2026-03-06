import express from 'express';
import Announcement from '../models/AnnouncementModel';
import Brand from '../models/BrandModel';

const router = express.Router();

// Get active announcements for top bar (brand specific)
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

    const now = new Date();

    // Get active announcements for this brand
    const announcements = await Announcement.find({
      brandId: brand._id,
      isActive: true,
      $and: [
        {
          $or: [
            { startDate: { $exists: false } },
            { startDate: null },
            { startDate: { $lte: now } }
          ]
        },
        {
          $or: [
            { endDate: { $exists: false } },
            { endDate: null },
            { endDate: { $gte: now } }
          ]
        }
      ]
    })
      .sort({ displayOrder: 1, createdAt: -1 })
      .select('message link backgroundColor textColor isMarquee')
      .lean();

    return res.status(200).json({
      success: true,
      announcements
    });

  } catch (error) {
    console.error('Error fetching announcements:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

export default router;