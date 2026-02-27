import express from 'express';
import { protect } from '../middleware/userAuth.middleware';
import { validateBrand } from '../middleware/userBrand.middleware';
import {
  createRazorpayOrder,
  placeRazorpayOrder,
  placeCodOrder,
  getUserOrders,
  getOrderById,
} from '../controllers/UserCheckoutController';

const router = express.Router();

// All checkout routes need authentication and brand validation
router.use(protect);
router.use(validateBrand);

// Razorpay routes
router.post('/razorpay/create', createRazorpayOrder);
router.post('/razorpay/verify', placeRazorpayOrder);

// COD route
router.post('/cod', placeCodOrder);

// Order history routes
router.get('/orders', getUserOrders);
router.get('/orders/:orderId', getOrderById);

export default router;