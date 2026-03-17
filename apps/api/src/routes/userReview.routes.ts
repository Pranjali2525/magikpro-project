import express from 'express';
import { protect } from '../middleware/userAuth.middleware';
import { validateBrand } from '../middleware/userBrand.middleware';
import {
  createOrUpdateProductReview,
  getProductReviews,
} from '../controllers/UserReviewController';

const router = express.Router();

router.use(validateBrand);

router.get('/product/:productId', getProductReviews);
router.post('/product/:productId', protect, createOrUpdateProductReview);

export default router;
