import { Request, Response, NextFunction } from 'express';
import Brand from '../models/BrandModel';

export const validateBrand = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const brandHeader = req.headers['x-brand'] as string;
    
    if (!brandHeader) {
      return res.status(400).json({
        status: 'error',
        message: 'Brand header (x-brand) is required'
      });
    }

    // Check if brand exists in database
    const brand = await Brand.findOne({ 
      $or: [
        { slug: brandHeader.toLowerCase() },
        { name: brandHeader }
      ]
    });

    if (!brand) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid brand'
      });
    }

    // Attach brand to request for later use
    (req as any).brand = {
      id: brand._id,
      slug: brand.slug,
      name: brand.name
    };
    
    next();
  } catch (error) {
    console.error('Brand validation error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Internal server error'
    });
  }
};