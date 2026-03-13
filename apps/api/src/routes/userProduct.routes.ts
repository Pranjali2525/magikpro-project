import express from 'express';
import {
  getAllProducts,
  getProductBySlug,
  getProductsByCategory,
  getTopSellingProducts
} from '../controllers/UserProductController';
import { validateBrand } from '../middleware/userBrand.middleware';

const router = express.Router();

router.get('/', validateBrand, getAllProducts);
router.get('/top', validateBrand, getTopSellingProducts)
router.get('/category/:categorySlug', validateBrand, getProductsByCategory);
router.get('/:slug', validateBrand, getProductBySlug);

export default router;