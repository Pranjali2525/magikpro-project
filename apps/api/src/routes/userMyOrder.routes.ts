import express from 'express';
import { protect } from '../middleware/userAuth.middleware';
import { validateBrand } from '../middleware/userBrand.middleware';
import {
  getUserOrders,
  getOrderById,
  getOrderByNumber,
  cancelOrder,
  trackOrder
} from '../controllers/UserMyOrderController';

const router = express.Router();

// Public tracking route (no auth required)
router.get('/track/:orderNumber', trackOrder);

// Protected routes (require auth and brand)
router.use(protect);
router.use(validateBrand);

router.get('/', getUserOrders);
router.get('/:orderId', getOrderById);
router.get('/number/:orderNumber', getOrderByNumber);
router.post('/:orderId/cancel', cancelOrder);

export default router;