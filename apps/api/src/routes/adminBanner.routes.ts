import express from 'express';
import { protect } from '../middleware/adminAuth.middleware';
import { validateBrand } from '../middleware/userBrand.middleware';
import {
  getBanners,
  createBanner,
  updateBanner,
  deleteBanner,
  reorderBanners
} from '../controllers/HomeController';

const router = express.Router();

// All admin banner routes require authentication
router.use(protect);
// router.use(validateBrand);

router.get('/', getBanners);
router.post('/', createBanner);
router.put('/:id', updateBanner);
router.delete('/:id', deleteBanner);
router.post('/reorder', reorderBanners);

export default router;