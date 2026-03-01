import express from 'express';
import { validateBrand } from '../middleware/userBrand.middleware';
import { getHomeData } from '../controllers/HomeController';

const router = express.Router();

// Public route - gets home page data for current brand
router.get('/', validateBrand, getHomeData);

export default router;