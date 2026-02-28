import express from 'express';
import { protect } from '../middleware/userAuth.middleware';
import { validateBrand } from '../middleware/userBrand.middleware';
import {
  getWishlist,
  addToWishlist,
  removeFromWishlist,
  clearWishlist,
  moveToCart,
  checkWishlistStatus,
} from '../controllers/UserWishlistController';

const router = express.Router();

// All wishlist routes require authentication and brand validation
router.use(protect);
router.use(validateBrand);

// Wishlist routes
router.get('/', getWishlist);
router.post('/add', addToWishlist);
router.delete('/:productId', removeFromWishlist);
router.delete('/', clearWishlist);
router.post('/:productId/move-to-cart', moveToCart);
router.get('/:productId/status', checkWishlistStatus);

export default router;