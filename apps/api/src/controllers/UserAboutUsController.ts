import { Request, Response } from 'express';
import Brand from '../models/BrandModel';

interface BrandRequest extends Request {
  brand?: {
    id: string;
    slug: string;
    name: string;
  };
}

// ==================== GET BRAND ABOUT PAGE DATA ====================
export const getBrandAboutPage = async (req: BrandRequest, res: Response) => {
  try {
    const brandSlug = req.brand?.slug || req.headers['x-brand'] as string;
    
    if (!brandSlug) {
      return res.status(400).json({
        status: 'error',
        message: 'Brand is required'
      });
    }

    const brand = await Brand.findOne({ slug: brandSlug }).select('-__v');

    if (!brand) {
      return res.status(404).json({
        status: 'error',
        message: 'Brand not found'
      });
    }

    // Return ALL brand data needed for about page
    return res.status(200).json({
      status: 'success',
      data: {
        brand: {
          id: brand._id,
          name: brand.name,
          slug: brand.slug,
          logo: brand.logo || null,
          primaryColor: brand.primaryColor || null,
          secondaryColor: brand.secondaryColor || null,
          email: brand.email || null,
          phone: brand.phone || null,
          address: brand.address || null,
          domain: brand.domain,
          createdAt: brand.createdAt,
          // Add any static about content or store these in DB later
          about: {
            title: `About ${brand.name}`,
            description: `${brand.name} is dedicated to providing exceptional products and services to our valued customers.`,
            mission: "To deliver quality and innovation in everything we do.",
            vision: "To be the most trusted brand in our industry.",
            story: `Founded in 2020, ${brand.name} has grown from a small startup to a trusted name in the industry. Our journey is driven by passion, innovation, and commitment to excellence.`,
            values: [
              "Customer First",
              "Quality Assurance",
              "Innovation",
              "Integrity",
              "Sustainability"
            ],
            team: [
              {
                name: "John Doe",
                role: "Founder & CEO",
                image: null
              },
              {
                name: "Jane Smith",
                role: "Head of Operations",
                image: null
              }
            ],
            stats: {
              founded: "2020",
              customers: "10,000+",
              products: "500+",
              employees: "50+"
            }
          }
        }
      }
    });

  } catch (error) {
    console.error('Get brand about page error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to fetch about page data'
    });
  }
};