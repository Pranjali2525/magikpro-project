import express from 'express';
import { 
  getAllBlogs, 
  getBlogBySlug 
} from '../controllers/UserBlogController';
import { validateBrand } from '../middleware/userBrand.middleware';

const router = express.Router();

// All blog routes are public but need brand validation
router.get('/', validateBrand, getAllBlogs);
router.get('/:slug', validateBrand, getBlogBySlug);

export default router;