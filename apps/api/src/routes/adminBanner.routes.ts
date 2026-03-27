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
import { upload } from '../middleware/upload';

const router = express.Router();

// All admin banner routes require authentication
router.use(protect);
// router.use(validateBrand);

router.get('/', getBanners);
router.post('/', upload.fields([{ name: 'imageFile', maxCount: 1 }, { name: 'mobileImageFile', maxCount: 1 }]), createBanner);
router.put('/:id', upload.fields([{ name: 'imageFile', maxCount: 1 }, { name: 'mobileImageFile', maxCount: 1 }]), updateBanner);
router.delete('/:id', deleteBanner);
router.post('/reorder', reorderBanners);

export default router;