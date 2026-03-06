import express from 'express';
import Category from '../models/CategoryModel';
import Brand from '../models/BrandModel';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { brand } = req.query;
    
    if (!brand) {
      return res.status(400).json({
        success: false,
        message: 'Brand parameter is required'
      });
    }

    // Find brand by slug
    const brandDoc = await Brand.findOne({ slug: brand });
    
    if (!brandDoc) {
      return res.status(404).json({
        success: false,
        message: 'Brand not found'
      });
    }

    // Get categories for this brand
    const categories = await Category.find({ brandId: brandDoc._id })
      .select('name slug')
      .sort({ name: 1 });

    return res.status(200).json({
      success: true,
      categories
    });

  } catch (error) {
    console.error('Error fetching categories:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

export default router;