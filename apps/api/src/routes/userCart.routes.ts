import express from 'express';
import { protect } from '../middleware/userAuth.middleware';
import { validateBrand } from '../middleware/userBrand.middleware';
import {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart
} from '../controllers/UserCartController';

const router = express.Router();

router.use(protect);
router.use(validateBrand);

// Cart routes
router.get('/', getCart);              
router.post('/add', addToCart);       
router.put('/:productId', updateCartItem); 
router.delete('/:productId', removeFromCart); 
router.delete('/', clearCart);           

export default router;